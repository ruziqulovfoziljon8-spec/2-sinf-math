/* =====================================================================
   1) F5 / YANGILASH => BOSH SAHIFA
   ===================================================================== */
(() => {
  const nav = performance.getEntriesByType("navigation")[0];
  const isReload = nav
    ? nav.type === "reload"
    : performance.navigation && performance.navigation.type === 1;

  const path = location.pathname;
  // "/", "/index", "/index.html" va "/papka/" bosh sahifa hisoblanadi
  const isHome = path.endsWith("/") || /\/index(\.html)?$/.test(path);

  if (isReload && !isHome && !/\/oyinlar\.html$/.test(path)) {
    const inFolder = /\/(sinf|hero)(\/|$)/.test(path);
    location.replace((inFolder ? "../" : "./") + "index.html");
  }
})();

/* =====================================================================
   2) MOBIL MENYU (hamburger): boshqa kodlarga bog'liq emas
   ===================================================================== */
(() => {
  const tg = document.querySelector(".tg");
  const links = document.querySelector(".links");
  if (!tg || !links) return;

  tg.setAttribute("type", "button");
  tg.setAttribute("aria-label", "Menyu");
  tg.setAttribute("aria-expanded", "false");

  const setOpen = (open) => {
    links.classList.toggle("open", open);
    tg.setAttribute("aria-expanded", String(open));
    tg.textContent = open ? "✕" : "☰";
  };

  tg.addEventListener("click", (e) => {
    e.stopPropagation();
    setOpen(!links.classList.contains("open"));
  });
  links.addEventListener("click", (e) => {
    if (e.target.closest("a")) setOpen(false);
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".nav")) setOpen(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });
  window.addEventListener("resize", () => {
    if (innerWidth > 820) setOpen(false);
  });
})();

/* =====================================================================
   3) SINFLAR PANELI: faol sinf + animatsiya + o'tish (BITTA ishlovchi)
   ===================================================================== */
(() => {
  const side = document.querySelector(".side");
  if (!side) return;

  const colors = {
    1: ["#ff4fa3", "#c04dff"],
    2: ["#4fc3f7", "#7c4dff"],
    3: ["#66e0a0", "#2fb6a0"],
    4: ["#ffd54f", "#ff9a5a"],
  };

  document.body.classList.add("enter");

  // joriy sinf: manzil "sinf2.html" yoki "sinf2" (Vercel .html siz) bo'lishi mumkin
  const m = /sinf(\d)(?:\.html)?\/?$/.exec(location.pathname);
  const current = m ? m[1] : null;

  side.querySelectorAll(".g").forEach((a) => {
    const s = a.dataset.s;
    if (colors[s]) {
      a.style.setProperty("--c1", colors[s][0]);
      a.style.setProperty("--c2", colors[s][1]);
    }
    // HTML dagi qo'lda yozilgan "on" tozalanadi: faqat joriy sinf yonadi
    a.classList.toggle("on", s === current);
  });

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  side.addEventListener("click", (e) => {
    const a = e.target.closest(".g");
    if (!a) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // yangi oynada ochish
    e.preventDefault();
    if (a.classList.contains("on")) return;

    const s = a.dataset.s;
    const [c1, c2] = colors[s] || colors[1];
    const href = a.href;

    if (reduce) {
      location.href = href;
      return;
    }

    // ripple
    const r = a.getBoundingClientRect();
    const d = Math.max(r.width, r.height);
    const rip = document.createElement("span");
    rip.className = "g-ripple";
    rip.style.cssText = `width:${d}px;height:${d}px;left:${
      e.clientX - r.left - d / 2
    }px;top:${e.clientY - r.top - d / 2}px`;
    a.appendChild(rip);
    setTimeout(() => rip.remove(), 700);

    // ikonka pop
    a.classList.remove("pop");
    void a.offsetWidth;
    a.classList.add("pop");

    // rangli parda
    const wipe = document.createElement("div");
    wipe.className = "page-wipe";
    wipe.style.setProperty("--c1", c1);
    wipe.style.setProperty("--c2", c2);
    wipe.style.setProperty("--x", r.left + r.width / 2 + "px");
    wipe.style.setProperty("--y", r.top + r.height / 2 + "px");
    wipe.innerHTML = `<span>${s}-sinf</span>`;
    document.body.appendChild(wipe);
    requestAnimationFrame(() => wipe.classList.add("go"));

    setTimeout(() => {
      location.href = href;
    }, 650);
  });

  // "Orqaga" tugmasi bilan qaytganda pardani olib tashlash
  window.addEventListener("pageshow", () =>
    document.querySelectorAll(".page-wipe").forEach((w) => w.remove())
  );
})();

/* =====================================================================
   4) KO'RINISH ANIMATSIYASI (.rv) VA HISOBLAGICHLAR (data-c)
   ===================================================================== */
(() => {
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("show");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.12 }
  );
  document.querySelectorAll(".rv").forEach((e) => io.observe(e));

  const cio = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target,
          end = +el.dataset.c;
        let c = 0;
        const s = Math.max(1, Math.round(end / 40));
        const t = setInterval(() => {
          c += s;
          if (c >= end) {
            c = end;
            clearInterval(t);
          }
          el.textContent = c;
        }, 28);
        cio.unobserve(el);
      }),
    { threshold: 0.5 }
  );
  document.querySelectorAll("[data-c]").forEach((c) => cio.observe(c));
})();

/* =====================================================================
   5) TOPSHIRIQLAR (#tasks bo'lgan sahifalarda)
   ===================================================================== */
const T = [
  {
    c: 1,
    n: 1,
    i: "🔍",
    t: "Mantiqiy sinov",
    q: "Bir sonni 3 ga ko‘paytirib, 15 ayirildi. Natija 27. Noma’lum sonni toping. Uni 5 ga ko‘paytirib 10 qo‘shilsa, nechchi chiqadi?",
    a: "3x − 15 = 27 → x = 14. Keyin 14·5 + 10 = 80.",
  },
  {
    c: 1,
    n: 9,
    i: "🔍",
    t: "Qalamlar taqsimoti",
    q: "Qutilarda 36, 48 va 60 ta qalam bor. Eng ko‘pi bilan nechta o‘quvchiga teng bo‘lib berish mumkin?",
    a: "EKUB(36, 48, 60) = 12 o‘quvchi; har biri 3, 4 va 5 tadan oladi. 12 ta qo‘shilsa ham 12 o‘quvchi qoladi.",
  },
  {
    c: 1,
    n: 16,
    i: "🔍",
    t: "Tarozilar",
    q: "1 kg + 2 kg = ananas. Ananas + 2 kg = tosh, tosh + 1 kg = tarvuz. Tarvuz necha kg?",
    a: "Ananas 3 kg, tosh 5 kg, tarvuz 6 kg.",
  },
  {
    c: 1,
    n: 22,
    i: "👩‍🏫",
    t: "4 litr suv",
    q: "3 va 5 litrlik idishlar bilan 4 litr suvni qanday o‘lchaysiz?",
    a: "5 L ni to‘ldirib 3 L ga quying (5 L da 2 L qoladi). 3 L ni bo‘shating, 2 L ni unga quying. 5 L ni to‘ldirib 3 L ni to‘ldiring (1 L ketadi) → 5 L da 4 L qoladi.",
  },
  {
    c: 1,
    n: 24,
    i: "🔬",
    t: "Ot savdosi",
    q: "Erkak ot 50 so‘mga oldi, 70 ga sotdi, 70 ga qayta oldi, 90 ga sotdi. Foyda yoki zarar?",
    a: "Sarf 120, daromad 160 → foyda 40 so‘m.",
  },
  {
    c: 1,
    n: 29,
    i: "💡",
    t: "Eng kichik son",
    q: "8, 4, 9, 1, 5, 3 raqamlaridan eng kichik uch xonali son tuzing (har raqam bir marta).",
    a: "134.",
  },
  {
    c: 2,
    n: 56,
    i: "🔍",
    t: "Uchta idish",
    q: "1-idishda 18 l, 2-idishda 6 l ko‘p, 3-idishda ularning yarmicha suv bor. Jami necha litr?",
    a: "2-idish 24 l, 3-idish (18+24):2 = 21 l. Jami 63 l.",
  },
  {
    c: 2,
    n: 60,
    i: "🏠",
    t: "Velosipedchilar",
    q: "Qarama-qarshi chiqqan velosipedchilar 12 va 15 km/soat tezlikda, orasi 54 km. Necha soatda uchrashadi?",
    a: "54 : 27 = 2 soat. Birinchisi 24 km, ikkinchisi 30 km yuradi.",
  },
  {
    c: 2,
    n: 71,
    i: "📝",
    t: "Tenglamalar",
    q: "2x + 37 = 89 va 3x − 14 = 67 ni yeching.",
    a: "x = 26 va x = 27.",
  },
  {
    c: 2,
    n: 79,
    i: "👥",
    t: "48 ta masala",
    q: "3 o‘quvchi 48 ta masala yechdi. 1-si 2-sidan 6 ta ko‘p, 3-si ularning o‘rtachasicha yechdi. Har biri nechta?",
    a: "x, x+6, x+3: 3x+9 = 48 → x = 13. Javob: 19, 13, 16.",
  },
  {
    c: 2,
    n: 83,
    i: "📝",
    t: "Mevali bog‘",
    q: "Olma x, nok x+6, uzum 2x+4, shaftoli x+9; jami 76. x ni toping.",
    a: "5x + 19 = 76 → x = 11. Olma 11, nok 17, uzum 26, shaftoli 20.",
  },
  {
    c: 2,
    n: 50,
    i: "📱",
    t: "Kutubxona kitoblari",
    q: "3 kunda 864 ta kitob keltirildi. 1-kun 2-kundan 96 ta kam, 3-kun esa 1- va 2-kun yig‘indisining yarmidan 48 ta ko‘p. 3-kuni nechta?",
    a: "1- va 2-kun yig‘indisi S: S + S/2 + 48 = 864 → S = 544. 3-kun = 272 + 48 = 320 ta.",
  },
];

const box = document.getElementById("tasks");
function draw(f) {
  if (!box) return;
  box.innerHTML = T.filter((x) => f == "all" || x.c == f)
    .map(
      (x) =>
        `<div class="card task"><div class="th"><span>${x.i}</span>${x.t}<span class="no">${x.n}-topshiriq</span></div><p>${x.q}</p><button class="btn">👀 Javobni ko‘rish</button><div class="ans"><b>Javob:</b> ${x.a}</div></div>`
    )
    .join("");
  box.querySelectorAll(".btn").forEach(
    (b) =>
      (b.onclick = () => {
        const a = b.nextElementSibling;
        a.classList.toggle("show");
        b.textContent = a.classList.contains("show")
          ? "🙈 Yashirish"
          : "👀 Javobni ko‘rish";
      })
  );
}
if (box) draw("all");
document.querySelectorAll(".tab").forEach(
  (t) =>
    (t.onclick = () => {
      document
        .querySelectorAll(".tab")
        .forEach((x) => x.classList.remove("on"));
      t.classList.add("on");
      draw(t.dataset.f);
    })
);

/* =====================================================================
   6) ALOQA SHAKLI (#send bo'lgan sahifada)
   ===================================================================== */
const sb = document.getElementById("send");
if (sb)
  sb.onclick = () => {
    const b = (i, v) => document.getElementById(i).classList.toggle("bad", v);
    const n = document.getElementById("name").value.trim().length < 2,
      p = document.getElementById("phone").value.replace(/\D/g, "").length < 7,
      r = !document.getElementById("role").value;
    b("fn", n);
    b("fp", p);
    b("fr", r);
    if (!(n || p || r)) {
      document.getElementById("ok").classList.add("show");
      ["name", "phone", "msg"].forEach(
        (i) => (document.getElementById(i).value = "")
      );
      document.getElementById("role").value = "";
    }
  };
