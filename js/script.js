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
   2) MOBIL MENYU: o'ng tomondan chiqadigan panel (drawer)
   ===================================================================== */
(() => {
  const tg = document.querySelector(".tg");
  const links = document.querySelector(".links");
  if (!tg || !links) return;

  const ICONS = { index: "🏠", kitob: "📖", oyinlar: "🎯", aloqa: "📞" };
  const brand = document.querySelector(".brand");

  const items = [...links.querySelectorAll("a")]
    .map((a, i) => {
      const href = a.getAttribute("href");
      const key = (href.match(/([a-z]+)\.html/) || [])[1] || "index";
      return `<a class="dr__a${
        a.classList.contains("on") ? " on" : ""
      }" style="--i:${i}" href="${href}">
        <i>${ICONS[key] || "•"}</i><span>${a.textContent}</span><em>→</em></a>`;
    })
    .join("");

  const ov = document.createElement("div");
  ov.className = "dr-ov";

  const dr = document.createElement("aside");
  dr.className = "dr";
  dr.setAttribute("role", "dialog");
  dr.setAttribute("aria-label", "Menyu");
  dr.innerHTML = `
    <div class="dr__top">
      <span class="dr__brand">${brand ? brand.textContent.trim() : ""}</span>
      <button class="dr__x" type="button" aria-label="Yopish">✕</button>
    </div>
    <nav class="dr__list">${items}</nav>
    <div class="dr__foot">🎓 2-sinf • Matematika</div>`;

  /* panel stillari shu yerning o'zida: style.css eski/keshda bo'lsa ham ishlaydi */
  const st = document.createElement("style");
  st.textContent = `
  .dr,.dr-ov{display:none}
  @media(max-width:820px){
    .links{display:none!important}
    .tg{display:grid!important;place-items:center}
    .dr,.dr-ov{display:flex}
  }
  .dr-ov{position:fixed;top:0;right:0;bottom:0;left:0;z-index:2147483000;background:rgba(5,4,15,.6);
    -webkit-backdrop-filter:blur(5px);backdrop-filter:blur(5px);
    opacity:0;visibility:hidden;transition:opacity .35s,visibility .35s}
  .dr-ov.open{opacity:1;visibility:visible}
  .dr{position:fixed;z-index:2147483001;top:10px;bottom:10px;right:0;width:min(86vw,300px);
    flex-direction:column;padding:22px 18px 18px;box-sizing:border-box;overflow:hidden;
    color:#f5f3ff;font-family:var(--body,Manrope,system-ui,sans-serif);
    background:
      radial-gradient(70% 40% at 100% 0%,#8b5cf63d,transparent 70%),
      radial-gradient(60% 35% at 0% 100%,#ff4d9d2e,transparent 70%),
      linear-gradient(180deg,#14102e,#0a0820);
    border:1px solid #ffffff24;border-right:0;border-radius:28px 0 0 28px;
    box-shadow:-24px 0 70px #000c,0 0 50px #8b5cf62e;
    transform:translateX(105%);visibility:hidden;
    transition:transform .45s cubic-bezier(.22,1,.36,1),visibility 0s .45s}
  .dr::before{content:"";position:absolute;left:0;right:0;top:0;height:3px;
    background:linear-gradient(90deg,#8b5cf6,#ff4d9d,#22d3ee)}
  .dr.open{transform:none;visibility:visible;transition-delay:0s}
  .dr__top{display:flex;align-items:center;justify-content:space-between;padding-bottom:16px;margin-bottom:16px;border-bottom:1px solid #ffffff1c}
  .dr__brand{font-family:var(--head,Unbounded,system-ui,sans-serif);font-weight:800;font-size:1.02rem;color:#fff}
  .dr__x{width:40px;height:40px;border-radius:13px;border:1px solid #ffffff33;cursor:pointer;
    background:linear-gradient(135deg,#8b5cf6,#ff4d9d);color:#fff;font-size:1.2rem;line-height:1;
    display:grid;place-items:center;box-shadow:0 8px 20px #8b5cf655;transition:transform .4s cubic-bezier(.22,1,.36,1)}
  .dr__x:hover{transform:rotate(90deg)}
  .dr__list{display:flex;flex-direction:column;gap:10px;overflow-y:auto}
  .dr__a{display:flex;align-items:center;gap:12px;padding:14px 16px;border-radius:16px;
    background:#ffffff0f;border:1px solid #ffffff1f;color:#e9e6ff;
    font-weight:800;font-size:.95rem;text-decoration:none;
    opacity:0;transform:translateX(30px)}
  .dr__a i{font-style:normal;font-size:1.15rem;width:26px;text-align:center}
  .dr__a span{flex:1}
  .dr__a em{font-style:normal;color:#8f8bb8}
  .dr__a:hover{background:#ffffff1c;border-color:#8b5cf6}
  .dr__a.on{background:linear-gradient(90deg,#8b5cf6,#ff4d9d);border-color:transparent;color:#fff;box-shadow:0 10px 26px #8b5cf666}
  .dr__a.on em{color:#fff}
  .dr.open .dr__a{opacity:1;transform:none;
    transition:opacity .45s ease,transform .45s cubic-bezier(.22,1,.36,1),background .25s,border-color .25s;
    transition-delay:calc(.12s + var(--i)*.07s),calc(.12s + var(--i)*.07s),0s,0s}
  .dr__foot{margin-top:auto;padding:14px 16px;border-radius:16px;text-align:center;
    background:#ffc5421f;border:1px solid #ffc54255;color:#ffc542;font-weight:800;font-size:.85rem}
  body.dr-lock{overflow:hidden}`;
  document.head.appendChild(st);

  document.body.append(ov, dr);

  tg.setAttribute("type", "button");
  tg.setAttribute("aria-label", "Menyu");
  tg.setAttribute("aria-expanded", "false");

  const setOpen = (open) => {
    ov.classList.toggle("open", open);
    dr.classList.toggle("open", open);
    document.body.classList.toggle("dr-lock", open);
    tg.setAttribute("aria-expanded", String(open));
    if (open) dr.querySelector(".dr__x").focus({ preventScroll: true });
  };

  tg.addEventListener("click", () => setOpen(!dr.classList.contains("open")));
  ov.addEventListener("click", () => setOpen(false));
  dr.querySelector(".dr__x").addEventListener("click", () => setOpen(false));
  dr.addEventListener("click", (e) => {
    if (e.target.closest(".dr__a")) setOpen(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });
  window.addEventListener("resize", () => {
    if (innerWidth > 820) setOpen(false);
  });

  // o'ngga surib yopish
  let x0 = null;
  dr.addEventListener(
    "touchstart",
    (e) => {
      x0 = e.touches[0].clientX;
    },
    { passive: true }
  );
  dr.addEventListener("touchend", (e) => {
    if (x0 !== null && e.changedTouches[0].clientX - x0 > 60) setOpen(false);
    x0 = null;
  });
})();

/* =====================================================================
   3) KO'RINISH ANIMATSIYASI (.rv) VA HISOBLAGICHLAR (data-c)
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
   4) ALOQA SHAKLI (#send bo'lgan sahifada)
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
