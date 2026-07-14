/* ════════════════════════════════════════════════════════════
   JOHN TAMO — i18n (UZ / EN)
   Plain classic script, runs before GSAP/SplitText touch the DOM.
   ════════════════════════════════════════════════════════════ */
(function () {
  const STORAGE_KEY = "jt-lang";

  const dict = {
    en: {
      nav_hairstyles: "Hairstyles",
      nav_beards: "Beards",
      nav_services: "Services",
      nav_atelier: "Atelier",
      nav_book: "Book Now",
      menu_reserve: "Reserve",
      menu_foot: "12 Regent Boulevard — Open Tue–Sun",

      hero_eyebrow: "Est. MMXVI — Gentlemen's Grooming",
      hero_sub: "Where the blade becomes a brush,<br/>and every gentleman leaves a masterpiece.",
      hero_scroll: "Scroll",
      hero_loc: "Atelier — 12 Regent Blvd",

      marquee: "Precision &#10038; Ritual &#10038; Craft &#10038; Heritage &#10038; ",

      showcase1_eyebrow: "The Collection — I",
      showcase1_heading: "Hairstyles",
      showcase2_eyebrow: "The Collection — II",
      showcase2_heading: "Beard&nbsp;Art",

      services_eyebrow: "The Menu",
      services_heading: "Rituals&nbsp;&amp;&nbsp;Rates",
      service1_title: "The Signature Cut",
      service1_desc: "Consultation, precision scissor work, hot-towel finish &amp; styling.",
      service2_title: "Skin Fade &amp; Detail",
      service2_desc: "Blade-sharp gradients, razor edging, architectural finish.",
      service3_title: "Royal Hot-Towel Shave",
      service3_desc: "Straight razor, three hot towels, cedarwood oils. The classic rite.",
      service4_title: "Beard Sculpting",
      service4_desc: "Shape architecture, razor lines, conditioning balm ritual.",
      service5_title: "The Gentleman's Duo",
      service5_desc: "Signature cut paired with full beard sculpting. One sitting.",
      service6_title: "The Full Tamo Experience",
      service6_desc: "Cut, royal shave, charcoal facial, scalp massage &amp; a pour of single malt.",

      about_eyebrow: "The Atelier",
      about_heading: "A&nbsp;chair&nbsp;is a&nbsp;throne",
      about_text1: "John Tamo cuts hair the way engravers work precious metal — slowly, deliberately, without apology. One client at a time. One standard: flawless.",
      about_text2: "Behind a discreet brass door on Regent Boulevard, the atelier hums with hot towels, cedar smoke and quiet confidence. You do not simply get a haircut here. You are composed.",
      stat1_label: "Years of craft",
      stat2_label: "Thousand cuts",
      stat3_label: "Master barbers",

      booking_eyebrow: "Reserve",
      booking_heading: "Take&nbsp;the Chair",
      booking_text: "Appointments only. We answer within the hour, during opening times.",
      detail_atelier_label: "Atelier",
      detail_atelier_value: "12 Regent Boulevard<br/>City Center",
      detail_hours_label: "Hours",
      detail_hours_value: "Tue – Sat · 10:00 – 21:00<br/>Sun · 11:00 – 18:00",
      detail_contact_label: "Contact",
      detail_social_label: "Social",

      form_name_label: "Your name",
      form_phone_label: "Phone",
      form_service_label: "Ritual",
      form_date_label: "Preferred date &amp; time",
      placeholder_name: "Jonathan Sterling",
      placeholder_phone: "+1 (___) ___-____",
      option1: "The Signature Cut — $65",
      option2: "Skin Fade &amp; Detail — $55",
      option3: "Royal Hot-Towel Shave — $45",
      option4: "Beard Sculpting — $40",
      option5: "The Gentleman's Duo — $95",
      option6: "The Full Tamo Experience — $150",
      submit_text: "Reserve Your Chair",
      booking_done: "Request received. We will call to confirm your sitting. &#10038;",

      footer_copy: "© MMXXVI John Tamo Atelier — Crafted with precision.",
      footer_top: "Back to top ↑",

      fallback_note: 'Simplified view — for the full animated experience, double-click <strong>START.bat</strong> in this folder (it opens the site at <em>http://localhost:8765</em>).',
    },

    uz: {
      nav_hairstyles: "Soch turmaklari",
      nav_beards: "Soqol",
      nav_services: "Xizmatlar",
      nav_atelier: "Ateler",
      nav_book: "Bron qiling",
      menu_reserve: "Bron qilish",
      menu_foot: "12 Regent bulvari — Seshanbadan yakshanbagacha ochiq",

      hero_eyebrow: "Est. MMXVI — Janoblar uchun parvarish",
      hero_sub: "Pichoq cho'tkaga aylanadigan,<br/>va har bir janob durdonaga aylanib ketadigan joy.",
      hero_scroll: "Pastga",
      hero_loc: "Ateler — 12 Regent bulvari",

      marquee: "Aniqlik &#10038; Marosim &#10038; Mahorat &#10038; Meros &#10038; ",

      showcase1_eyebrow: "Kolleksiya — I",
      showcase1_heading: "Soch turmaklari",
      showcase2_eyebrow: "Kolleksiya — II",
      showcase2_heading: "Soqol&nbsp;san'ati",

      services_eyebrow: "Menyu",
      services_heading: "Marosim&nbsp;va&nbsp;narxlar",
      service1_title: "Firma sartaroshligi",
      service1_desc: "Maslahat, aniq qaychi ishi, issiq sochiq bilan yakunlash va turmaklash.",
      service2_title: "Skin Feyd va nozik ishlov",
      service2_desc: "O'tkir chegaralar, ustara bilan nafis chiziqlar, mukammal yakun.",
      service3_title: "Qirollik issiq sochiqli soqol olish",
      service3_desc: "To'g'ri ustara, uchta issiq sochiq, sadr yog'ochi moylari. Klassik marosim.",
      service4_title: "Soqolni shakllantirish",
      service4_desc: "Shakl arxitekturasi, ustara chiziqlari, parvarish balzami marosimi.",
      service5_title: "Janoblar Duosi",
      service5_desc: "Firma sartaroshligi va to'liq soqol shakllantirish birgalikda. Bir o'tirishda.",
      service6_title: "To'liq Tamo tajribasi",
      service6_desc: "Sartaroshlik, qirollik soqol olish, ko'mir bilan yuz parvarishi, bosh massaji va single malt viski bilan.",

      about_eyebrow: "Ateler",
      about_heading: "Kreslo — bu&nbsp;taxt",
      about_text1: "Jon Tamo sochni xuddi zargarlar qimmatbaho metallga ishlov bergandek kesadi — shoshilmasdan, ongli ravishda, hech qanday uzrsiz. Bir vaqtning o'zida — bitta mijoz. Bitta standart: mukammallik.",
      about_text2: "Regent bulvaridagi ko'zga tashlanmas jez eshik ortida, ateler issiq sochiqlar, sadr tutuni va sokin ishonch bilan yashaydi. Bu yerda shunchaki soch oldirmaysiz — siz yaratilasiz.",
      stat1_label: "Yillik tajriba",
      stat2_label: "Ming marta kesilgan soch",
      stat3_label: "Usta sartaroshlar",

      booking_eyebrow: "Bron qilish",
      booking_heading: "Kreslo&nbsp;egallang",
      booking_text: "Faqat oldindan yozilish orqali. Ish vaqtida bir soat ichida javob beramiz.",
      detail_atelier_label: "Ateler",
      detail_atelier_value: "12 Regent bulvari<br/>Shahar markazi",
      detail_hours_label: "Ish vaqti",
      detail_hours_value: "Seshanba – shanba · 10:00 – 21:00<br/>Yakshanba · 11:00 – 18:00",
      detail_contact_label: "Aloqa",
      detail_social_label: "Ijtimoiy tarmoq",

      form_name_label: "Ismingiz",
      form_phone_label: "Telefon",
      form_service_label: "Xizmat turi",
      form_date_label: "Qulay sana va vaqt",
      placeholder_name: "Alisher Nazarov",
      placeholder_phone: "+998 (__) ___-__-__",
      option1: "Firma sartaroshligi — $65",
      option2: "Skin Feyd va nozik ishlov — $55",
      option3: "Qirollik issiq sochiqli soqol olish — $45",
      option4: "Soqolni shakllantirish — $40",
      option5: "Janoblar Duosi — $95",
      option6: "To'liq Tamo tajribasi — $150",
      submit_text: "Kresloni bron qiling",
      booking_done: "So'rovingiz qabul qilindi. Uchrashuvni tasdiqlash uchun sizga qo'ng'iroq qilamiz. &#10038;",

      footer_copy: "© MMXXVI John Tamo Atelier — Aniqlik bilan yaratilgan.",
      footer_top: "Yuqoriga ↑",

      fallback_note: 'Soddalashtirilgan ko\'rinish — to\'liq animatsiyali tajriba uchun ushbu papkadagi <strong>START.bat</strong> faylini ikki marta bosing (u saytni <em>http://localhost:8765</em> manzilida ochadi).',
    },
  };

  function apply(lang) {
    const strings = dict[lang] || dict.uz;
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = strings[el.dataset.i18n];
      if (value !== undefined) el.innerHTML = value;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const value = strings[el.dataset.i18nPlaceholder];
      if (value !== undefined) el.placeholder = value;
    });
    document.querySelectorAll(".lang-switch__btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === lang);
    });

    localStorage.setItem(STORAGE_KEY, lang);
  }

  const saved = localStorage.getItem(STORAGE_KEY);
  apply(saved === "en" ? "en" : "uz");

  document.querySelectorAll(".lang-switch__btn").forEach((btn) => {
    btn.addEventListener("click", () => apply(btn.dataset.lang));
  });
})();
