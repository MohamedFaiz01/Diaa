/* ============================================
   ضياء الثريا — main.js
   بخور ومنتجات سودانية
   ملاحظة أمنية: لا يتم استخدام innerHTML مع أي مُدخل من المستخدم،
   وكل النصوص الديناميكية تُدرج عبر textContent.
   ============================================ */
(function () {
  "use strict";

  /* ---------- ثوابت المتجر ---------- */
  const WHATSAPP_NUMBER = "966559709460"; // 0559709460

  /* ---------- الأقسام ---------- */
  const CATEGORIES = [
    { id: "bakhour", name: "بخور وعطور",      icon: "🪔", count: 48 },
    { id: "care",    name: "دلكة وعناية",     icon: "🫙", count: 26 },
    { id: "spices",  name: "بهارات وتوابل",   icon: "🌶️", count: 54 },
    { id: "drinks",  name: "مشروبات سودانية", icon: "🍵", count: 31 },
    { id: "oils",    name: "زيوت وعسل",       icon: "🍯", count: 22 },
    { id: "henna",   name: "حناء وأعشاب",     icon: "🌿", count: 19 },
    { id: "gifts",   name: "هدايا وأطقم",     icon: "🎁", count: 14 }
  ];

  /* ---------- المنتجات ---------- */
  const PRODUCTS = [
    // بخور وعطور
    { id: 1,  name: "بخور صندل فاخر",        cat: "bakhour", icon: "🪵", price: 85,  old: 105, unit: "١٠٠ جم", tag: "الأكثر طلباً" },
    { id: 2,  name: "عود كمبودي",            cat: "bakhour", icon: "🌳", price: 220, old: null, unit: "٥٠ جم",  tag: "فاخر" },
    { id: 3,  name: "لبان دكر",              cat: "bakhour", icon: "🪨", price: 25,  old: null, unit: "٢٥٠ جم", tag: null },
    { id: 4,  name: "مسك أبيض",              cat: "bakhour", icon: "⚪", price: 45,  old: null, unit: "٥٠ جم",  tag: null },
    { id: 5,  name: "عنبر خام",              cat: "bakhour", icon: "🟤", price: 130, old: 155, unit: "٢٥ جم",  tag: "خصم" },
    { id: 6,  name: "خلطة بخور الثريا",      cat: "bakhour", icon: "✨", price: 95,  old: null, unit: "١٠٠ جم", tag: "توقيعنا" },
    { id: 7,  name: "بخور عود معطر",         cat: "bakhour", icon: "🕯️", price: 60,  old: null, unit: "٧٥ جم",  tag: null },

    // دلكة وعناية
    { id: 8,  name: "دلكة سودانية أصلية",    cat: "care",    icon: "🫙", price: 35,  old: 45,   unit: "٢٥٠ جم", tag: "خصم" },
    { id: 9,  name: "صابون دلكة",            cat: "care",    icon: "🧼", price: 18,  old: null, unit: "قطعة",   tag: null },
    { id: 10, name: "شمرة العروس",           cat: "care",    icon: "🌸", price: 55,  old: null, unit: "٥٠٠ جم", tag: null },
    { id: 11, name: "زيت السمسم للدلكة",     cat: "care",    icon: "🧴", price: 40,  old: null, unit: "٥٠٠ مل", tag: null },
    { id: 12, name: "خلطة خميرة العناية",    cat: "care",    icon: "🥣", price: 30,  old: null, unit: "٢٥٠ جم", tag: null },

    // بهارات وتوابل
    { id: 13, name: "شطة سودانية",           cat: "spices",  icon: "🌶️", price: 12,  old: null, unit: "٢٥٠ جم", tag: null },
    { id: 14, name: "كبابة (فلفل أسود)",     cat: "spices",  icon: "⚫", price: 15,  old: null, unit: "٢٠٠ جم", tag: null },
    { id: 15, name: "قرفة عيدان",            cat: "spices",  icon: "🪵", price: 18,  old: 22,   unit: "٢٠٠ جم", tag: "خصم" },
    { id: 16, name: "كمون مطحون",            cat: "spices",  icon: "🥄", price: 10,  old: null, unit: "٢٠٠ جم", tag: null },
    { id: 17, name: "حلبة مطحونة",           cat: "spices",  icon: "🌰", price: 9,   old: null, unit: "٢٥٠ جم", tag: null },
    { id: 18, name: "بهارات الكبسة",         cat: "spices",  icon: "🧂", price: 16,  old: null, unit: "٢٠٠ جم", tag: null },

    // مشروبات سودانية
    { id: 19, name: "كركديه سوداني",         cat: "drinks",  icon: "🌺", price: 22,  old: 28,   unit: "٥٠٠ جم", tag: "الأكثر طلباً" },
    { id: 20, name: "حلومر (تمر هندي)",      cat: "drinks",  icon: "🍹", price: 20,  old: null, unit: "٥٠٠ جم", tag: null },
    { id: 21, name: "تبش (بامية مجففة)",     cat: "drinks",  icon: "🥬", price: 28,  old: null, unit: "٥٠٠ جم", tag: null },
    { id: 22, name: "عرقسوس",                cat: "drinks",  icon: "🫚", price: 16,  old: null, unit: "٢٥٠ جم", tag: null },
    { id: 23, name: "قرفة للمشروب",          cat: "drinks",  icon: "☕", price: 14,  old: null, unit: "٢٥٠ جم", tag: null },

    // زيوت وعسل
    { id: 24, name: "زيت حبة البركة",        cat: "oils",    icon: "🫗", price: 38,  old: null, unit: "٢٥٠ مل", tag: null },
    { id: 25, name: "عسل سدر سوداني",        cat: "oils",    icon: "🍯", price: 120, old: 145, unit: "٥٠٠ جم", tag: "خصم" },
    { id: 26, name: "عسل طلح",               cat: "oils",    icon: "🐝", price: 95,  old: null, unit: "٥٠٠ جم", tag: null },
    { id: 27, name: "زيت النخيل الأحمر",     cat: "oils",    icon: "🧴", price: 30,  old: null, unit: "٥٠٠ مل", tag: null },

    // حناء وأعشاب
    { id: 28, name: "حناء سودانية",          cat: "henna",   icon: "🌿", price: 20,  old: null, unit: "٢٥٠ جم", tag: null },
    { id: 29, name: "محلب",                  cat: "henna",   icon: "🌾", price: 24,  old: null, unit: "٢٥٠ جم", tag: null },
    { id: 30, name: "ورق سدر مطحون",         cat: "henna",   icon: "🍃", price: 18,  old: null, unit: "٢٠٠ جم", tag: null },

    // هدايا وأطقم
    { id: 31, name: "طقم بخور + مبخرة",      cat: "gifts",   icon: "🎁", price: 165, old: 195, unit: "طقم",   tag: "هدية" },
    { id: 32, name: "سلة هدايا سودانية",     cat: "gifts",   icon: "🧺", price: 240, old: null, unit: "سلة",   tag: "هدية" }
  ];

  const CAT_NAME = Object.fromEntries(CATEGORIES.map(c => [c.id, c.name]));

  /* ---------- Helpers ---------- */
  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const money = n => n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  /* ---------- شعار: الرجوع لبديل SVG عند غياب الصورة ---------- */
  (function logoFallback() {
    $$(".brand__mark img").forEach(img => {
      const swap = () => {
        img.hidden = true;
        const fb = img.parentElement.querySelector(".brand__fallback");
        if (fb) fb.hidden = false;
      };
      img.addEventListener("error", swap);
      if (img.complete && img.naturalWidth === 0) swap();
    });
  })();

  /* ---------- الأقسام ---------- */
  const catsEl = $("#cats");
  catsEl.innerHTML = CATEGORIES.map(c => `
    <button class="cat" data-cat="${c.id}" type="button">
      <span class="cat__icon" aria-hidden="true">${c.icon}</span>
      <strong>${c.name}</strong>
      <small>${c.count} منتج</small>
    </button>
  `).join("");

  /* ---------- أزرار التصفية ---------- */
  const filtersEl = $("#filters");
  filtersEl.innerHTML = [{ id: "all", name: "الكل" }, ...CATEGORIES]
    .map(c => `<button class="chip${c.id === "all" ? " is-active" : ""}" data-filter="${c.id}" type="button" role="tab">${c.name}</button>`)
    .join("");

  /* ---------- المنتجات ---------- */
  const gridEl  = $("#products-grid");
  const emptyEl = $("#empty");

  function productCard(p) {
    const old = p.old ? `<s>${money(p.old)}</s>` : "";
    const tag = p.tag ? `<span class="product__tag">${p.tag}</span>` : "";
    return `
      <article class="product" data-cat="${p.cat}">
        <div class="product__thumb">${tag}<span aria-hidden="true">${p.icon}</span></div>
        <div class="product__body">
          <span class="product__cat">${CAT_NAME[p.cat] || ""}</span>
          <h3 class="product__name">${p.name}</h3>
          <div class="product__foot">
            <div class="price">
              <strong>${money(p.price)}</strong>
              <small>ر.س / ${p.unit}</small>
              ${old}
            </div>
            <button class="add" data-add="${p.id}" aria-label="أضف ${p.name} إلى السلة" type="button">+</button>
          </div>
        </div>
      </article>`;
  }

  const state = { filter: "all", query: "" };

  function render() {
    const q = state.query.trim();
    const list = PRODUCTS.filter(p => {
      const okCat = state.filter === "all" || p.cat === state.filter;
      const okQ = !q || p.name.includes(q) || (CAT_NAME[p.cat] || "").includes(q);
      return okCat && okQ;
    });
    gridEl.innerHTML = list.map(productCard).join("");
    emptyEl.hidden = list.length > 0;
  }

  render();

  /* ---------- التصفية والبحث ---------- */
  filtersEl.addEventListener("click", e => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    state.filter = btn.dataset.filter;
    $$(".chip", filtersEl).forEach(c => c.classList.toggle("is-active", c === btn));
    render();
  });

  catsEl.addEventListener("click", e => {
    const btn = e.target.closest("[data-cat]");
    if (!btn) return;
    state.filter = btn.dataset.cat;
    $$(".chip", filtersEl).forEach(c => c.classList.toggle("is-active", c.dataset.filter === state.filter));
    render();
    $("#products").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  $("#search").addEventListener("input", e => {
    state.query = e.target.value.slice(0, 60);
    render();
  });

  /* ---------- السلة ---------- */
  let cartCount = 0;
  const cartEl  = $("#cartCount");
  const toastEl = $("#toast");
  let toastTimer;

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2400);
  }

  gridEl.addEventListener("click", e => {
    const btn = e.target.closest("[data-add]");
    if (!btn) return;
    const p = PRODUCTS.find(x => String(x.id) === btn.dataset.add);
    if (!p) return;
    cartCount += 1;
    cartEl.textContent = String(cartCount);
    if (cartEl.animate) {
      cartEl.animate(
        [{ transform: "scale(1)" }, { transform: "scale(1.35)" }, { transform: "scale(1)" }],
        { duration: 320, easing: "ease-out" }
      );
    }
    toast("تمت إضافة «" + p.name + "» إلى السلة");
  });

  $("#cartBtn").addEventListener("click", () => {
    toast(cartCount ? "لديك " + cartCount + " منتج في السلة — أرسل طلبك عبر واتساب" : "سلتك فارغة حالياً");
  });

  /* ---------- القائمة على الجوال ---------- */
  const burger = $("#burger");
  const nav = $("#nav");

  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", String(open));
  });

  nav.addEventListener("click", e => {
    if (e.target.closest(".nav__link")) {
      nav.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
    }
  });

  /* ---------- الهيدر الثابت ---------- */
  const header = $("#header");
  const onScroll = () => header.classList.toggle("is-stuck", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- تفعيل رابط القسم الحالي ---------- */
  const sections = $$("main section[id]");
  const navLinks = $$(".nav__link");
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === "#" + id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(s => spy.observe(s));
  }

  /* ---------- ظهور تدريجي ---------- */
  const revealTargets = $$(".section__head, .cat, .product, .about__text, .about__cards, .offer, .contact__info, .contact__form, .feature");
  revealTargets.forEach(el => el.classList.add("reveal"));
  if ("IntersectionObserver" in window) {
    const revealObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach(el => revealObs.observe(el));
  } else {
    revealTargets.forEach(el => el.classList.add("is-in"));
  }

  /* ---------- نموذج التواصل → واتساب ----------
     لا يوجد خادم ولا قاعدة بيانات: الرسالة تُبنى في المتصفح
     وتُفتح في واتساب. لا تُخزَّن أي بيانات ولا تُرسل لأي طرف ثالث. */
  const form = $("#contactForm");
  const note = $("#formNote");

  form.addEventListener("submit", e => {
    e.preventDefault();

    const name  = $("#name").value.trim();
    const phone = $("#phone").value.trim();
    const msg   = $("#msg").value.trim();

    const fail = text => {
      note.style.color = "#b3261e";
      note.textContent = text;
    };

    if (!name || !phone || !msg) {
      fail("الرجاء تعبئة جميع الحقول المطلوبة.");
      return;
    }
    if (!/^0\d{9}$/.test(phone.replace(/[\s-]/g, ""))) {
      fail("الرجاء إدخال رقم جوال صحيح (مثال: 0500000000).");
      return;
    }

    const text =
      "السلام عليكم، ضياء الثريا\n" +
      "الاسم: " + name + "\n" +
      "الجوال: " + phone + "\n" +
      "الطلب/الاستفسار: " + msg;

    const url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);
    window.open(url, "_blank", "noopener,noreferrer");

    note.style.color = "";
    note.textContent = "تم تجهيز رسالتك — أكمل الإرسال من نافذة واتساب.";
    form.reset();
  });

  /* ---------- السنة ---------- */
  $("#year").textContent = String(new Date().getFullYear());
})();
