/* Matematika olami — «Matematika – bilim kaliti» kitobidagi topshiriqlar
   A-bo‘lim: Sonlar va amallar | B-bo‘lim: Geometriya va o‘lchovlar | C-bo‘lim: TIMSS mantiqiy masalalar
   Ulanish: hero/oyinlar.html ichida <script src="../js/oyinlar.js"></script> va <div id="oy-root"></div> */
(function () {
  "use strict";
  var root = document.getElementById("oy-root");
  if (!root) return;

  /* Belgi rasmlari joylashgan papka (oyinlar.html ga nisbatan) */
  var ICON_BASE = "../images/belgilar/";

  var SYM = {
    kashf: {
      n: "Kashf et!",
      f: "05-kashf-et.png",
      e: "💡",
      a: ["#f59e0b", "#f97316"],
    },
    hisob: {
      n: "Hisoblash laboratoriyasi",
      f: "03-hisoblash-laboratoriyasi.png",
      e: "🔬",
      a: ["#16a34a", "#0d9488"],
    },
    texno: {
      n: "Texno-topshiriq",
      f: "10-texno-topshiriq.png",
      e: "📱",
      a: ["#f97316", "#ff4fa3"],
    },
    birga: {
      n: "Birgalikda yeching",
      f: "07-birgalikda-yeching.png",
      e: "👥",
      a: ["#7c4dff", "#a855f7"],
    },
    hayot: {
      n: "Hayotdan misol",
      f: "09-hayotdan-misol.png",
      e: "🏠",
      a: ["#f97316", "#ef4444"],
    },
    sabab: {
      n: "Sababini top",
      f: "02-sababini-top.png",
      e: "❗",
      a: ["#2563eb", "#7c4dff"],
    },
    formula: {
      n: "Formula ustasi",
      f: "04-formula-ustasi.png",
      e: "📝",
      a: ["#16a34a", "#65a30d"],
    },
    boshqa: {
      n: "Boshqacha yo‘l bilan yech",
      f: "06-boshqacha-yol-bilan-yech.png",
      e: "🧩",
      a: ["#f59e0b", "#ff4fa3"],
    },
  };

  var SEC = {
    A: "A-bo‘lim · Sonlar va amallar",
    B: "B-bo‘lim · Geometriya va o‘lchovlar",
    C: "C-bo‘lim · TIMSS mantiqiy masalalar",
  };

  /* ---------- yordamchilar ---------- */
  function norm(v) {
    return String(v)
      .toLowerCase()
      .replace(/\s+/g, "")
      .replace(/[’‘`ʻʼ']/g, "")
      .replace(/[−–—]/g, "-")
      .replace(/[×*]/g, "x")
      .replace(/[÷]/g, ":")
      .replace(",", ".");
  }
  function dot(color) {
    return '<span class="tk-s" style="--c:' + color + '"></span>';
  }
  function rep(color, n) {
    var s = "";
    for (var i = 0; i < n; i++) s += dot(color);
    return s;
  }
  var LT = ["<"],
    GT = [">"],
    EQ = ["="];
  var PLUS = ["+"],
    MINUS = ["-"];

  /* ---------- A11: sonli piramidalar ---------- */
  function pyramids() {
    var bases = [
      [10, 10, 5, 20],
      [14, 12, 7, 25],
      [9, 12, 11, 6],
      [10, 8, 11, 4],
    ];
    var html = '<div class="tk-pyrs">',
      ans = {};
    bases.forEach(function (b, n) {
      var r2 = [b[0] + b[1], b[1] + b[2], b[2] + b[3]];
      var r3 = [r2[0] + r2[1], r2[1] + r2[2]];
      var top = r3[0] + r3[1];
      var k = "p" + n + "_";
      ans[k + "t"] = top;
      ans[k + "a"] = r3[0];
      ans[k + "b"] = r3[1];
      ans[k + "c"] = r2[0];
      ans[k + "d"] = r2[1];
      ans[k + "e"] = r2[2];
      html +=
        '<div class="tk-pyr">' +
        '<div class="tk-pr">[[' +
        k +
        "t]]</div>" +
        '<div class="tk-pr">[[' +
        k +
        "a]][[" +
        k +
        "b]]</div>" +
        '<div class="tk-pr">[[' +
        k +
        "c]][[" +
        k +
        "d]][[" +
        k +
        "e]]</div>" +
        '<div class="tk-pr">' +
        b
          .map(function (x) {
            return '<b class="tk-bx">' + x + "</b>";
          })
          .join("") +
        "</div></div>";
    });
    return { html: html + "</div>", ans: ans };
  }

  /* ---------- A14: ko‘paytirish jadvali diagonali ---------- */
  function diag() {
    var html = '<div class="tk-grid2">',
      ans = {};
    for (var i = 1; i <= 10; i++) {
      var k = "d" + i;
      ans[k] = i * i;
      html += "<span>" + i + " × " + i + " = [[" + k + "]]</span>";
    }
    return { html: html + "</div>", ans: ans };
  }

  /* ---------- A23: sehrli kvadrat ---------- */
  function magic() {
    var g = [
      [24, 22, "a", 35],
      [23, "b", 34, "c"],
      ["d", "e", 22, "f"],
      ["g", 34, "h", 23],
    ];
    var html =
      '<div class="tk-sqwrap"><div class="tk-sqsum">110</div><div class="tk-sq">';
    g.forEach(function (r) {
      r.forEach(function (c) {
        html +=
          typeof c === "number"
            ? '<b class="tk-bx">' + c + "</b>"
            : "[[" + c + "]]";
      });
    });
    return html + "</div></div>";
  }

  var P11 = pyramids(),
    D14 = diag();

  /* ---------- topshiriqlar ---------- */
  function T(sec, no, sym, html, ans, hint, extra) {
    var t = {
      id: sec + no,
      lbl: sec + no,
      sec: sec,
      no: no,
      sym: sym,
      html: html,
      ans: ans,
      hint: hint,
    };
    if (extra) for (var k in extra) t[k] = extra[k];
    return t;
  }

  var TASKS = [
    /* ===== A-bo‘lim ===== */
    T(
      "A",
      5,
      "boshqa",
      "<p>Masalani <b>ikki usulda</b> — tenglama tuzib va arifmetik amallar yordamida — daftaringizda yeching, so‘ng javobni yozing.</p>" +
        '<div class="tk-box">Toshkent hayvonot bog‘ida 12 ta yangi nodir qush keltirildi. Ulardan 3 tasi qirg‘iy, qolganlari kaklik. Hayvonot bog‘ida nechta kaklik keltirilgan?</div>' +
        "<p>Javob: [[a]] ta kaklik</p>",
      { a: 9 },
      "Tenglama: 3 + x = 12. Arifmetik usul: 12 − 3."
    ),

    T(
      "A",
      8,
      "hisob",
      "<p>Hisoblang. Natijani <b>santimetrlarda</b> ifodalang (1 dm = 10 cm).</p>" +
        "<p>5 dm 4 cm + 2 dm 5 cm = [[a]] cm</p><p>2 dm 6 cm + 3 dm 3 cm = [[b]] cm</p>" +
        "<p>9 dm 5 cm − 7 dm 3 cm = [[c]] cm</p><p>8 dm 6 cm − 2 dm 4 cm = [[d]] cm</p>",
      { a: 79, b: 59, c: 22, d: 62 },
      "Avval desimetrlarni santimetrga aylantiring: 5 dm 4 cm = 54 cm."
    ),

    T(
      "A",
      9,
      "sabab",
      "<p>Taqqoslang. Katakka <b>&lt;</b>, <b>&gt;</b> yoki <b>=</b> belgisini yozing.</p>" +
        '<div class="tk-cmp"><span>14 [[a]] 19</span><span>10 + 10 [[b]] 19</span><span>20 − 5 [[c]] 10 + 3</span>' +
        "<span>18 [[d]] 16 − 5</span><span>18 − 9 [[e]] 10</span><span>12 + 6 [[f]] 19 − 5</span></div>",
      { a: LT, b: GT, c: GT, d: GT, e: LT, f: GT },
      "Avval ikkala tomonni alohida hisoblang, so‘ng natijalarni solishtiring.",
      { sm: ["a", "b", "c", "d", "e", "f"] }
    ),

    T(
      "A",
      10,
      "hisob",
      "<p>Rim raqamlariga doir misollarni bajaring va taqqoslang (&lt;, &gt; yoki =).</p>" +
        '<div class="tk-cmp tk-col"><span>VII + XIV [[a]] XVI + VII</span><span>XXX − IV [[b]] XXVI</span>' +
        "<span>IX + IX + IX [[c]] XIV + II</span><span>XVII + XX [[d]] XXXIV</span></div>",
      { a: LT, b: EQ, c: GT, d: GT },
      "Rim raqamlarini oddiy songa aylantiring: V = 5, X = 10, IX = 9, XIV = 14 ...",
      { sm: ["a", "b", "c", "d"] }
    ),

    T(
      "A",
      11,
      "kashf",
      "<p>Qonuniyatni aniqlang va bo‘sh kataklardagi sonlarni to‘ldiring. (Pastki qatorni ko‘ring: yuqoridagi katak o‘zining ostidagi ikkita katak yig‘indisiga teng.)</p>" +
        P11.html,
      P11.ans,
      "Masalan, 10 va 10 ustida 10 + 10 = 20 turadi. Shu tarzda yuqoriga qarab boring.",
      { pyr: true }
    ),

    T(
      "A",
      12,
      "formula",
      "<p>Tenglamalarni yeching (X ning qiymatini toping).</p>" +
        "<p>X + 34 − 3 = 56 → X = [[a]]</p><p>X − 20 + 6 = 11 → X = [[b]]</p><p>X + 67 − 8 = 99 → X = [[c]]</p>",
      { a: 25, b: 25, c: 40 },
      "Avval chap tomondagi ma’lum sonlarni birlashtiring: X + 34 − 3 = X + 31.",
      {}
    ),

    T(
      "A",
      13,
      "hayot",
      "<p>Misollarni yeching va javobi <b>30 dan katta</b> bo‘lgan olmalar sonini yozing.</p>" +
        '<div class="tk-grid3"><span>12 + 11</span><span>18 + 14</span><span>15 + 16</span><span>19 + 11</span><span>18 + 13</span><span>12 + 10</span><span>13 + 19</span><span>15 + 16</span><span>13 + 16</span></div>' +
        "<p>30 dan katta javobli olmalar soni: [[a]] ta</p>",
      { a: 5 },
      "Har bir yig‘indini hisoblang. 30 ning o‘zi «30 dan katta» emas!"
    ),

    T(
      "A",
      14,
      "hisob",
      "<p>Ko‘paytirish jadvalida diagonal bo‘ylab qizil rangdagi tushirib qoldirilgan sonlar bor. Ularni toping.</p>" +
        D14.html,
      D14.ans,
      "Diagonaldagi har bir katakda son o‘z-o‘ziga ko‘paytiriladi: 1×1, 2×2, 3×3 ..."
    ),

    T(
      "A",
      15,
      "formula",
      "<p>Tenglik to‘g‘ri bo‘lishi uchun katakka mos amalni (<b>+</b> yoki <b>−</b>) qo‘ying.</p>" +
        '<div class="tk-grid3"><span>20 [[a]] 4 = 16</span><span>19 [[b]] 5 = 14</span><span>10 [[c]] 7 = 17</span>' +
        "<span>12 [[d]] 8 = 4</span><span>20 [[e]] 4 = 16</span><span>3 [[f]] 8 = 11</span>" +
        "<span>13 [[g]] 3 = 16</span><span>15 [[h]] 2 = 13</span></div>",
      {
        a: MINUS,
        b: MINUS,
        c: PLUS,
        d: MINUS,
        e: MINUS,
        f: PLUS,
        g: PLUS,
        h: MINUS,
      },
      "Natija boshlang‘ich sondan kichik bo‘lsa ayirish, katta bo‘lsa qo‘shish kerak.",
      { sm: ["a", "b", "c", "d", "e", "f", "g", "h"] }
    ),

    T(
      "A",
      16,
      "kashf",
      "<p>Ketma-ketlikni davom ettirib, amallarni bajaring. Boshlang‘ich son: <b>2</b>.</p>" +
        '<div class="tk-chain"><b>2</b><em>+10</em>[[a]]<em>−2</em>[[b]]<em>−7</em>[[c]]<em>+6</em>[[d]]<em>+2</em>[[e]]<em>−10</em>[[f]]<em>−2</em>[[g]]</div>',
      { a: 12, b: 10, c: 3, d: 9, e: 11, f: 1, g: -1 },
      "Har safar oldingi katakdagi natijadan davom eting. Oxirgi amalda 1 dan 2 ni ayirsangiz nol dan ham kichik son chiqadi (−1)."
    ),

    T(
      "A",
      17,
      "kashf",
      "<p>Qonuniyatni aniqlang. Birinchi gulda markaziy son 15: 6 + 9 = 15 va 11 + 4 = 15. Qolgan ikkita gulning markazidagi sonni toping.</p>" +
        '<div class="tk-pz"><div>2-gul: yuqori 6, chap 5, o‘ng 4, past 3 → markaz: [[a]]</div>' +
        "<div>3-gul: yuqori 8, chap 12, o‘ng 5, past 9 → markaz: [[b]]</div></div>",
      { a: 9, b: 17 },
      "Qarama-qarshi turgan ikkita bargning yig‘indisini toping."
    ),

    T(
      "A",
      19,
      "sabab",
      "<p>Azizada raqamli kartochkalar bor: <b>1, 8, 6, 3, 2</b>. U kartochkalar yordamida qaysi <b>eng kichik uch xonali</b> sonni ko‘rsata oladi? Har bir kartochkadan faqat bir marta foydalanish mumkin.</p>" +
        "<p>Javob: [[a]]</p>",
      { a: 123 },
      "Eng kichik uch xonali son uchun yuzlar xonasiga eng kichik raqamni qo‘ying."
    ),

    T(
      "A",
      20,
      "hayot",
      "<p>Daraxtning 4 ta shoxi bor. Har bir shoxida yana 4 tadan shoxchalari bor, bu shoxchalar ham yana 4 tadan mayda shoxchalarga bo‘lingan va ularning har birida bittadan olma bor. Barcha olmalar soni nechta?</p>" +
        "<p>Javob: [[a]] ta olma</p>",
      { a: 64 },
      "4 × 4 × 4 ni hisoblang."
    ),

    T(
      "A",
      23,
      "kashf",
      "<p>Sehrli kvadratni to‘ldiring: har bir qator, har bir ustun va ikkala diagonaldagi sonlar yig‘indisi <b>110</b> bo‘lsin.</p>" +
        magic(),
      { a: 29, b: 41, c: 12, d: 35, e: 13, f: 40, g: 28, h: 25 },
      "Birinchi qatordan boshlang: 24 + 22 + ? + 35 = 110. Keyin ustun va diagonallarni ishlating.",
      { sq: true }
    ),

    T(
      "A",
      24,
      "formula",
      "<p>Anvar chizishni yaxshi ko‘radi. U uzunligi <b>8 dm</b> va kengligi <b>5 dm</b> bo‘lgan rasm chizmoqchi.</p>" +
        "<p>Rasmning perimetri: [[a]] dm</p><p>Rasmning yuzi: [[b]] dm²</p>",
      { a: 26, b: 40 },
      "Perimetr = 2 × (uzunlik + kenglik), yuza = uzunlik × kenglik."
    ),

    T(
      "A",
      26,
      "kashf",
      "<p>Amallarni bajaring, javoblarni o‘sish tartibida joylashtiring. Navro‘z bayramida pishiriladigan o‘zbek milliy taomining nomini bilib oling.</p>" +
        '<div class="tk-grid2 tk-ltr">' +
        "<span><b>L</b> 117 + 29 − 9 × 6</span><span><b>S</b> 98 − 7 × 7</span>" +
        "<span><b>U</b> (120 − 17) + 6 × 3 − 59</span><span><b>A</b> 80 : 10 + 80</span>" +
        "<span><b>M</b> 203 − 6 : 2 − 120</span><span><b>A</b> 8 × 9 + 49</span><span><b>K</b> 98 + 2 × 8 + 21</span></div>" +
        '<p class="tk-sm">Javoblar: 49, 62, 80, 88, 92, 113, 135</p>' +
        "<p>Taom nomi: [[a]]</p>",
      { a: ["sumalak"] },
      "Amallar tartibi: avval qavs, so‘ng ko‘paytirish va bo‘lish, keyin qo‘shish va ayirish. Eng kichik javob 49, eng kattasi 135.",
      { wide: ["a"] }
    ),

    T(
      "A",
      29,
      "texno",
      "<p>Har bir shaklning vaznini toping. Muvozanatdagi tarozi: barcha shakllar jami <b>80</b> ga teng, har bir tarozi ikki tomoni teng.</p>" +
        '<div class="tk-pz">' +
        "<div>1-quti: " +
        rep("#a855f7", 4) +
        rep("#facc15", 2) +
        "</div>" +
        "<div>2-quti: " +
        rep("#38bdf8", 2) +
        rep("#a855f7", 2) +
        "</div>" +
        "<div>3-quti: " +
        rep("#f97316", 2) +
        rep("#a855f7", 3) +
        "</div>" +
        "<div>4-quti: " +
        rep("#38bdf8", 1) +
        rep("#facc15", 2) +
        "</div></div>" +
        '<p class="tk-sm">Qutilar juft-juft muvozanatda: 1- va 2-quti teng, 3- va 4-quti teng, ularning yig‘indisi esa 40 + 40.</p>' +
        "<p>" +
        dot("#a855f7") +
        " = 2 &nbsp; " +
        dot("#facc15") +
        " = [[a]] &nbsp; " +
        dot("#38bdf8") +
        " = [[b]] &nbsp; " +
        dot("#f97316") +
        " = [[c]]</p>",
      { a: 6, b: 8, c: 7 },
      "Har bir quti 20 ga teng. 1-quti: 4 × 2 + 2 × (sariq) = 20.",
      {}
    ),

    /* ===== B-bo‘lim ===== */
    T(
      "B",
      2,
      "formula",
      "<p>Berilgan to‘g‘ri to‘rtburchaklarning perimetri va yuzini hisoblang.</p>" +
        '<div class="tk-tbl">' +
        "<span>10 cm × 4 cm:</span><span>P = [[p1]] cm</span><span>S = [[s1]] cm²</span>" +
        "<span>8 cm × 6 cm:</span><span>P = [[p2]] cm</span><span>S = [[s2]] cm²</span>" +
        "<span>5 cm × 5 cm:</span><span>P = [[p3]] cm</span><span>S = [[s3]] cm²</span>" +
        "<span>10 cm × 10 cm:</span><span>P = [[p4]] cm</span><span>S = [[s4]] cm²</span>" +
        "<span>7 cm × 3 cm:</span><span>P = [[p5]] cm</span><span>S = [[s5]] cm²</span>" +
        "<span>5 cm × 1 cm:</span><span>P = [[p6]] cm</span><span>S = [[s6]] cm²</span></div>",
      {
        p1: 28,
        s1: 40,
        p2: 28,
        s2: 48,
        p3: 20,
        s3: 25,
        p4: 40,
        s4: 100,
        p5: 20,
        s5: 21,
        p6: 12,
        s6: 5,
      },
      "Perimetr = 2 × (a + b), yuza = a × b."
    ),

    T(
      "B",
      7,
      "formula",
      "<p>Teng yonli uchburchakning ikki yon tomoni <b>a = 6 cm</b>, <b>b = 6 cm</b>, perimetri <b>P = 16 cm</b>. Asosining uzunligi c ni toping.</p>" +
        "<p>c = [[a]] cm</p>",
      { a: 4 },
      "Perimetr — barcha tomonlar yig‘indisi: 6 + 6 + c = 16."
    ),

    T(
      "B",
      14,
      "hayot",
      "<p>Bir shisha sutning massasi <b>800 gramm</b>, yarim shisha sut esa <b>450 gramm</b> massaga ega. Bo‘sh shishaning massasini toping.</p>" +
        "<p>Javob: [[a]] gramm</p>",
      { a: 100 },
      "Ikkala massa farqi — shishaning yarmidagi sut massasi: 800 − 450 = 350 g. Butun sut necha gramm?"
    ),

    /* ===== C-bo‘lim ===== */
    T(
      "C",
      6,
      "sabab",
      "<p>Sentyabr oyi birinchi yarmining o‘rtasi <b>chorshanba</b>ga to‘g‘ri keladi. Sentyabr oyining ikkinchi yarmining o‘rtasi haftaning qaysi kuniga to‘g‘ri keladi?</p>" +
        "<p>Javob: [[a]]</p>",
      { a: ["payshanba"] },
      "Sentyabrda 30 kun. Birinchi yarmi: 1–15 (o‘rtasi 8-sana), ikkinchi yarmi: 16–30 (o‘rtasi 23-sana). Ular orasida 15 kun bor.",
      { wide: ["a"] }
    ),

    T(
      "C",
      9,
      "hayot",
      "<p>Sinfga 30 ta kompas sotib olindi. 8 ta kompasni 1-qatorga, 9 ta kompasni 2-qatorga tarqatishdi. Uchinchi qatorga nechta kompas qoldi?</p>" +
        "<p>Javob: [[a]] ta</p>",
      { a: 13 },
      "30 − 8 − 9."
    ),

    T(
      "C",
      13,
      "hayot",
      "<p>Hayvonot bog‘ida 3 ta katta ayiq va bitta ayiqcha bor. Ularga haftasiga <b>28 kg</b> olma beriladi. Ayiq bolasi kattalaridan ikki barobar kam yeydi. Katta ayiqlar qancha olma yeydi?</p>" +
        "<p>Javob: [[a]] kg</p>",
      { a: 24 },
      "Ayiqchaning ulushini 1 qism desak, har bir katta ayiq 2 qism yeydi: 3 × 2 + 1 = 7 qism = 28 kg."
    ),

    T(
      "C",
      16,
      "sabab",
      "<p>Sinfda 20 kishi tishlarni tish pastasi bilan, 16 kishi esa tish kukuni bilan yuvishni yaxshi ko‘radi. Sinfda <b>32</b> kishi bor. Bu qanday bo‘lishi mumkin? Ikkala usulni ham yoqtiradigan o‘quvchilar nechta?</p>" +
        "<p>Javob: [[a]] kishi</p>",
      { a: 4 },
      "20 + 16 = 36, sinfda esa 32 kishi. Ortiqcha 4 kishi ikki marta sanalgan."
    ),

    T(
      "C",
      17,
      "kashf",
      "<p>O‘qituvchi sinfdagi o‘quvchilarni uchburchak shaklida joylashtirdi: birinchi qatorga 1 nafar, ikkinchi qatorga 2 nafar, uchinchi qatorga 3 nafar o‘quvchi va hokazo. Keyin ularni <b>kvadrat</b> shaklida qayta joylashtirdi. Sinfdagi o‘quvchilar soni 50 nafardan ortiq emas. Sinfda necha nafar o‘quvchi bor?</p>" +
        "<p>Javob: [[a]] nafar</p>",
      { a: 36 },
      "Uchburchak sonlari: 1, 3, 6, 10, 15, 21, 28, 36, 45. Ulardan qaysi biri kvadrat son (6 × 6 kabi)?"
    ),

    T(
      "C",
      19,
      "formula",
      "<p>Agar 3 ta qalam 9 so‘m bo‘lsa, 1 ta qalam necha so‘m turadi?</p>" +
        "<p>Javob: [[a]] so‘m</p>",
      { a: 3 },
      "9 ni 3 ga bo‘ling."
    ),

    T(
      "C",
      20,
      "birga",
      "<p>Visola poyezdning boshidan <b>17-vagon</b>ga, Malika esa oxiridan <b>9-vagon</b>ga chiqdi. Shunda qizlar qo‘shni vagonlarda ketayotganligi ma’lum bo‘ldi. Poyezdda nechta vagon bo‘lishi mumkin? (ikkita javob bor)</p>" +
        "<p>[[a]] yoki [[b]] ta vagon</p>",
      { a: [24, 26], b: [24, 26] },
      "Malikaning boshidan hisoblangan o‘rni = vagonlar soni − 8. U 16-yoki 18-vagonda bo‘lishi kerak."
    ),

    T(
      "C",
      21,
      "birga",
      "<p>Ikkita yashikda jami <b>40</b> ta apelsin solingan. Har bir yashikdan bir xil miqdorda apelsin olingandan keyin, birinchisida 15 ta, ikkinchisida 9 ta apelsin qoldi. Dastlab har bir yashikda nechta apelsin bo‘lgan?</p>" +
        "<p>Birinchi yashikda: [[a]] ta, ikkinchi yashikda: [[b]] ta</p>",
      { a: 23, b: 17 },
      "Qolganlar: 15 + 9 = 24. Demak, jami olingan: 40 − 24 = 16 ta, har bir yashikdan esa 16 : 2 ta."
    ),

    T(
      "C",
      23,
      "birga",
      "<p>Oilada to‘rtta bola bor — Malika, Imron, Madina va Lola. Ular <b>5, 8, 13 va 15</b> yoshda. Qizlardan biri bog‘chaga boradi. Malika Imrondan kattaroq. Malika va Madina yoshining yig‘indisi uchga bo‘linadi. Har bir bolaning yoshini toping.</p>" +
        "<p>Malika: [[a]] &nbsp; Imron: [[b]] &nbsp; Madina: [[c]] &nbsp; Lola: [[d]]</p>",
      { a: 13, b: 8, c: 5, d: 15 },
      "Bog‘chaga boradigan qiz — eng kichigi (5 yosh). Qaysi ikki yosh yig‘indisi 3 ga bo‘linadi: 8 + 13 = 21, 13 + 5 = 18 ...",
      {}
    ),

    T(
      "C",
      24,
      "sabab",
      "<p>2 ta ota va 2 ta o‘g‘il baliq oviga chiqdi. Ular 3 ta baliq tutishdi. Har biri bittadan baliq oldi. Qanday qilib? Baliq ovlagan odamlar necha kishi edi?</p>" +
        "<p>Javob: [[a]] kishi</p>",
      { a: 3 },
      "Bitta odam ham ota, ham o‘g‘il bo‘lishi mumkin: bobo, ota va o‘g‘il."
    ),

    T(
      "C",
      25,
      "kashf",
      "<p>Bir sonni o‘yladim. Uni 3 ga ko‘paytirib, 6 qo‘shsam 18 chiqadi. Men qaysi sonni o‘yladim?</p>" +
        "<p>X × 3 + 6 = 18 → X = [[a]]</p>",
      { a: 4 },
      "Teskari yo‘l bilan: 18 − 6 = 12, keyin 12 : 3."
    ),

    T(
      "C",
      28,
      "hayot",
      "<p>Amir Temur muzeyiga boshlang‘ich sinf o‘quvchilari <b>uch guruhga</b> bo‘linib borishdi. Har bir guruh uchun <b>5 ta avtobus</b> keldi, har bir avtobusga <b>ikkitadan sinf</b> joylashdi. Muzeyga nechta sinf borgan?</p>" +
        "<p>Javob: [[a]] ta sinf</p>",
      { a: 30 },
      "3 × 5 × 2."
    ),
  ];

  /* ---------- holat ---------- */
  var done = {},
    state = {};
  function st(id) {
    return state[id] || (state[id] = { vals: {} });
  }
  function pIdx(el) {
    var p = el.closest(".oy-panel");
    return p ? +p.getAttribute("data-i") : 0;
  }
  function pEl(i) {
    return root.querySelector('.oy-panel[data-i="' + i + '"]');
  }

  /* ---------- chizish ---------- */
  function topHtml() {
    var n = Object.keys(done).length,
      total = TASKS.length;
    var chips = TASKS.map(function (t, i) {
      return (
        '<a class="tab tk-chip' +
        (done[t.id] ? " on" : "") +
        '" href="#tk-' +
        i +
        '" data-act="go" data-i="' +
        i +
        '">' +
        (done[t.id] ? "✓ " : "") +
        t.lbl +
        "</a>"
      );
    }).join("");
    return (
      '<div class="tk-top"><div class="oy-bar"><span class="oy-cnt">Bajarildi: ' +
      n +
      "/" +
      total +
      '</span><div class="oy-track"><div style="width:' +
      (n / total) * 100 +
      '%"></div></div></div>' +
      '<div class="tabs tk-tabs">' +
      chips +
      "</div>" +
      (n === total
        ? '<div class="oy-c tk-win"><div class="oy-big">🏆</div><div class="oy-h3">Barakalla! Barcha ' +
          total +
          " ta topshiriq bajarildi!</div></div>"
        : "") +
      "</div>"
    );
  }

  function inputHtml(k, t) {
    var wide = t.wide && t.wide.indexOf(k) > -1,
      sm = t.sm && t.sm.indexOf(k) > -1;
    return (
      '<input class="oy-input tk-in' +
      (wide ? " tk-wide" : "") +
      (sm ? " tk-sm1" : "") +
      '" data-k="' +
      k +
      '" autocomplete="off" inputmode="' +
      (wide || sm ? "text" : "decimal") +
      '">'
    );
  }

  function bodyHtml(t) {
    return (
      '<div class="tk-tx' +
      (t.pyr ? " tk-tx-pyr" : "") +
      '">' +
      t.html.replace(/\[\[(\w+)\]\]/g, function (_, k) {
        return inputHtml(k, t);
      }) +
      '</div><div class="oy-row"><button class="oy-btn" data-act="check">Tekshirish ✔</button>' +
      '<button class="oy-btn tk-ghost" data-act="hint">💡 Maslahat</button></div>' +
      '<div class="oy-fb"></div><div class="tk-hint" hidden>' +
      t.hint +
      "</div>"
    );
  }

  function panelHtml(i) {
    var t = TASKS[i],
      y = SYM[t.sym];
    return (
      '<section class="oy-panel" id="tk-' +
      i +
      '" data-i="' +
      i +
      '" style="--ac1:' +
      y.a[0] +
      ";--ac2:" +
      y.a[1] +
      '"><header>' +
      '<span class="oy-hicon"><img class="tk-ic" src="' +
      ICON_BASE +
      y.f +
      '" alt="' +
      y.n +
      '" data-e="' +
      y.e +
      '"></span>' +
      '<div class="oy-ht"><small>' +
      SEC[t.sec] +
      " · " +
      y.n +
      "</small><b>" +
      t.no +
      "-topshiriq</b></div>" +
      '<button class="oy-reset" data-act="reset" title="Qaytadan" aria-label="Qaytadan">↻</button></header>' +
      '<div class="oy-body">' +
      bodyHtml(t) +
      "</div></section>"
    );
  }

  function fill(p, i) {
    var t = TASKS[i],
      s = st(t.id);
    Array.prototype.forEach.call(
      p.querySelectorAll("img.tk-ic"),
      function (im) {
        im.addEventListener("error", function () {
          im.replaceWith(document.createTextNode(im.getAttribute("data-e")));
        });
      }
    );
    Array.prototype.forEach.call(p.querySelectorAll(".tk-in"), function (inp) {
      var k = inp.getAttribute("data-k");
      if (s.vals[k] != null) inp.value = s.vals[k];
      if (done[t.id]) inp.classList.add("is-ok");
    });
    if (done[t.id]) setFb(p, "🎉 Barakalla! Hammasi to‘g‘ri!", true);
  }

  function render() {
    root.innerHTML =
      '<div class="tk-wrap">' +
      topHtml() +
      '<div class="tk-list">' +
      TASKS.map(function (_, i) {
        return panelHtml(i);
      }).join("") +
      "</div></div>";
    TASKS.forEach(function (_, i) {
      fill(pEl(i), i);
    });
  }
  function rerender(i) {
    var old = pEl(i),
      tmp = document.createElement("div");
    tmp.innerHTML = panelHtml(i);
    var np = tmp.firstChild;
    old.replaceWith(np);
    fill(np, i);
    refreshTop();
  }

  function setFb(p, msg, ok) {
    var f = p.querySelector(".oy-fb");
    if (!f) return;
    f.textContent = msg;
    f.style.color = ok ? "#7ddc8a" : "#ff7a90";
  }
  function refreshTop() {
    var tp = root.querySelector(".tk-top");
    if (tp) tp.outerHTML = topHtml();
  }

  /* ---------- tekshirish ---------- */
  function check(p, i) {
    var t = TASKS[i],
      inputs = p.querySelectorAll(".tk-in"),
      good = 0;
    Array.prototype.forEach.call(inputs, function (inp) {
      var k = inp.getAttribute("data-k"),
        a = t.ans[k],
        v = norm(inp.value);
      var list = Array.isArray(a) ? a : [a];
      var ok =
        v !== "" &&
        list.some(function (x) {
          return norm(x) === v;
        });
      inp.classList.toggle("is-ok", ok);
      inp.classList.toggle("is-bad", !ok);
      if (ok) good++;
    });
    if (good === inputs.length) {
      done[t.id] = true;
      setFb(p, "🎉 Barakalla! Hammasi to‘g‘ri!", true);
      refreshTop();
    } else {
      setFb(
        p,
        "To‘g‘ri: " +
          good +
          "/" +
          inputs.length +
          ". Qizil kataklarni qayta tekshiring.",
        false
      );
    }
  }

  /* ---------- hodisalar ---------- */
  root.addEventListener("input", function (e) {
    var k = e.target.getAttribute && e.target.getAttribute("data-k");
    if (k && e.target.classList.contains("tk-in")) {
      st(TASKS[pIdx(e.target)].id).vals[k] = e.target.value;
      e.target.classList.remove("is-ok", "is-bad");
    }
  });
  root.addEventListener("keydown", function (e) {
    if (
      e.key === "Enter" &&
      e.target.classList &&
      e.target.classList.contains("tk-in")
    )
      check(e.target.closest(".oy-panel"), pIdx(e.target));
  });
  root.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-act]") : null;
    if (!b || b.tagName === "INPUT") return;
    var act = b.getAttribute("data-act");
    if (act === "go") {
      e.preventDefault();
      var target = document.getElementById("tk-" + b.getAttribute("data-i"));
      if (target && target.scrollIntoView)
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    var p = b.closest(".oy-panel"),
      i = pIdx(b),
      t = TASKS[i];
    if (act === "check") check(p, i);
    else if (act === "hint") {
      var h = p.querySelector(".tk-hint");
      if (h) h.hidden = !h.hidden;
    } else if (act === "reset") {
      delete state[t.id];
      delete done[t.id];
      rerender(i);
    }
  });

  /* ---------- uslublar (style.css ga tegmaslik uchun shu yerda) ---------- */
  var css = document.createElement("style");
  css.textContent =
    ".tk-top{--ac1:#7c4dff;--ac2:#ff4fa3;margin-bottom:22px}" +
    ".tk-tabs{justify-content:center!important;flex-wrap:wrap!important;overflow:visible!important}" +
    ".tk-win{margin-top:18px;padding:18px;border-radius:22px;background:#7ddc8a1f;border:1px solid #7ddc8a55}" +
    ".oy-hicon{overflow:hidden;padding:0;background:#ffffff33!important}.tk-ic{width:100%;height:100%;object-fit:contain}" +
    ".tk-tx{text-align:left;max-width:700px;margin:0 auto 14px;line-height:1.9;font-weight:500}" +
    ".tk-tx p{margin:10px 0}.tk-sm{color:var(--mut);font-size:.9rem}" +
    ".tk-in{width:92px;margin:2px 6px;padding:8px 10px;font-size:1.05rem;display:inline-block;vertical-align:middle}.tk-wide{width:150px}.tk-sm1{width:60px}" +
    ".tk-ghost{background:#1a1640!important;border:1px solid var(--line)!important;box-shadow:none!important}" +
    ".tk-hint{max-width:600px;margin:14px auto 0;padding:12px 16px;border-radius:14px;background:#ffd54f1f;border:1px solid #ffd54f66;color:#ffe9a0;font-size:.93rem;text-align:left}" +
    ".tk-hint[hidden]{display:none}" +
    ".tk-pz{background:#0f0c2b;border:1px solid var(--line);border-radius:18px;padding:14px 16px;margin:12px 0;text-align:center}" +
    ".tk-s{display:inline-block;width:1.2em;height:1.2em;vertical-align:-.2em;margin:0 2px;border-radius:50%;background:var(--c)}" +
    ".tk-chain{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:center;margin:18px 0;font-size:1.1rem}" +
    ".tk-chain b{padding:8px 16px;border-radius:12px;border:2px solid #f59e0b;background:#0f0c2b}.tk-chain em{font-style:normal;color:#4fc3f7;font-weight:800}" +
    ".tk-chain .tk-in{width:70px;margin:0}" +
    ".tk-box{padding:14px 16px;border-radius:16px;border:1px solid #ff4fa366;background:#ff4fa314;margin:10px 0}" +
    ".tk-cmp{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px 16px;margin:12px 0}" +
    ".tk-col{grid-template-columns:1fr}" +
    ".tk-grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:6px 16px;margin:12px 0}" +
    ".tk-grid3{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:6px 16px;margin:12px 0}" +
    ".tk-ltr b{display:inline-block;min-width:1.6em;margin-right:4px;color:var(--y)}" +
    ".tk-tbl{display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:6px 10px;align-items:center;margin:12px 0}" +
    ".tk-bx{display:inline-block;min-width:58px;padding:8px 6px;margin:0;text-align:center;border-radius:12px;border:2px solid #f59e0b;background:#0f0c2b}" +
    ".tk-pyrs{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:16px;margin:14px 0}" +
    ".tk-pyr{background:#0f0c2b;border:1px solid var(--line);border-radius:18px;padding:12px 8px}" +
    ".tk-pr{display:flex;justify-content:center;gap:6px;margin:6px 0}" +
    ".tk-pr .tk-in{width:62px;margin:0;padding:8px 4px;text-align:center}" +
    ".tk-sqwrap{text-align:center;margin:14px 0}.tk-sqsum{font-size:1.6rem;font-weight:800;color:#ff7a90;margin-bottom:8px}" +
    ".tk-sq{display:grid;grid-template-columns:repeat(4,70px);gap:6px;justify-content:center}" +
    ".tk-sq .tk-bx{min-width:0;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:1.15rem;padding:10px 0}" +
    ".tk-sq .tk-in{width:70px;margin:0;padding:10px 4px;text-align:center}" +
    ".tk-wrap .oy-body{min-height:0}.tk-list .oy-panel{margin-bottom:30px;scroll-margin-top:90px}.tk-chip{text-decoration:none;color:#08221d}.tk-chip.on{color:#fff}" +
    "@media(max-width:620px){.tk-in{width:78px}.tk-wide{width:120px}.tk-sm1{width:54px}.tk-sq{grid-template-columns:repeat(4,58px)}.tk-sq .tk-in{width:58px}.tk-pr .tk-in{width:52px}.tk-bx{min-width:48px}.tk-tbl{grid-template-columns:1fr}}";
  document.head.appendChild(css);

  render();
})();
