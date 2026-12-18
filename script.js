
/* =====================================
   1. قائمة الموبايل
===================================== */

const mobileMenuBtn =
  document.getElementById("mobileMenuToggle") ||
  document.getElementById("mobileMenuBtn");

const mobileMenu = document.getElementById("mobileMenu");

if (mobileMenuBtn && mobileMenu) {

  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = !mobileMenu.classList.contains("hidden");

    mobileMenu.classList.toggle("hidden", isOpen);
    mobileMenu.classList.toggle("flex", !isOpen);

    mobileMenuBtn.textContent = isOpen ? "☰" : "✕";
    mobileMenuBtn.setAttribute("aria-expanded", String(!isOpen));
  });

  mobileMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
      mobileMenu.classList.remove("flex");

      mobileMenuBtn.textContent = "☰";
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });
}


/* =====================================
   2. تفاصيل الرياضات والمرافق
===================================== */

const facilityNotice = document.getElementById("facilityNotice");

document.querySelectorAll(".detail-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    if (facilityNotice) {
      facilityNotice.textContent = btn.getAttribute("data-detail");
    }
  });
});


/* =====================================
   3. فلترة الفعاليات
===================================== */

const eventButtons = document.querySelectorAll(".filter-btn");
const eventCards = document.querySelectorAll(".event-card");

eventButtons.forEach(btn => {
  btn.addEventListener("click", () => {

    const filter = btn.getAttribute("data-filter");

    eventButtons.forEach(b => {
      b.classList.remove("active", "bg-sky-600", "text-white");
      b.classList.add("bg-[#0b2140]", "text-slate-200");
    });

    btn.classList.add("active", "bg-sky-600", "text-white");
    btn.classList.remove("bg-[#0b2140]", "text-slate-200");

    eventCards.forEach(card => {
      const category = card.getAttribute("data-category");

      card.style.display =
        filter === "all" || category === filter ? "" : "none";
    });

  });
});


/* =====================================
   4. فلترة معرض الصور
===================================== */

const galleryButtons = document.querySelectorAll(".g-filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

galleryButtons.forEach(btn => {
  btn.addEventListener("click", () => {

    const filter = btn.getAttribute("data-gallery");

    galleryButtons.forEach(b => {
      b.classList.remove("active", "bg-sky-600", "text-white");
      b.classList.add("bg-[#0b2140]", "text-slate-200");
    });

    btn.classList.add("active", "bg-sky-600", "text-white");
    btn.classList.remove("bg-[#0b2140]", "text-slate-200");

    galleryItems.forEach(item => {
      const category = item.getAttribute("data-gcat");

      item.style.display =
        filter === "all" || category === filter ? "" : "none";
    });

  });
});


/* =====================================
   5. الأسئلة الشائعة
===================================== */

document.querySelectorAll(".faq-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const body = btn.nextElementSibling;

    if (body) {
      body.classList.toggle("hidden");
    }
  });
});


/* =====================================
   6. نموذج التواصل
===================================== */

const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

if (contactForm && formFeedback) {

  contactForm.addEventListener("submit", e => {
    e.preventDefault();

    const nameInput =
      document.getElementById("fullName")?.value.trim();

    formFeedback.textContent =
      `تم تجهيز رسالتك يا ${nameInput || "صديقنا"}، لكن الإرسال الفعلي يحتاج ربطه بخادم (Backend).`;

    contactForm.reset();
  });

}


/* =====================================
   7. الوضع الليلي والنهاري
===================================== */

const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("clubTheme");

function applyTheme(isLight) {

  document.body.classList.toggle("light-mode", isLight);

  if (themeToggle) {
    themeToggle.textContent = isLight ? "Dark Mode" : "Light Mode";
  }

}

applyTheme(savedTheme === "light");

if (themeToggle) {

  themeToggle.addEventListener("click", () => {

    const nextIsLight =
      !document.body.classList.contains("light-mode");

    localStorage.setItem(
      "clubTheme",
      nextIsLight ? "light" : "dark"
    );

    applyTheme(nextIsLight);

  });

}


/* =====================================
   8. الترجمة العربية والإنجليزية
===================================== */

const langToggle = document.getElementById("langToggle");

const translations = {

  ar: {
    langBtn: "English",

    clubName: "نادي الصيد الرياضي بالمحلة الكبرى",

    navHome: "الرئيسية",
    navAbout: "عن النادي",
    navNews: "الأخبار",
    navBoard: "مجلس الإدارة",
    navSports: "الرياضات والمرافق",
    navEvents: "الفعاليات",
    navGallery: "معرض الصور",
    navContact: "تواصل معنا",

    heroTitle: "أهلاً بكم في نادي الصيد الرياضي بالمحلة الكبرى",
    heroDesc: "مجتمع رياضي واجتماعي يجمع أعضاءه وأسرهم في المحلة الكبرى.",

    btnExplore: "اكتشف النادي",
    btnLatest: "آخر الأخبار"
  },

  en: {
    langBtn: "العربية",

    clubName: "El-SAID Sporting Club",

    navHome: "Home",
    navAbout: "About",
    navNews: "News",
    navBoard: "Board of Directors",
    navSports: "Sports & Facilities",
    navEvents: "Events",
    navGallery: "Gallery",
    navContact: "Contact Us",

    heroTitle: "Welcome to El-SAID Sporting Club",
    heroDesc: "A sports and social community bringing members and their families together in El Mahalla El Kubra.",

    btnExplore: "Explore Club",
    btnLatest: "Latest News"
  }

};


// تحديد اللغة المحفوظة
let currentLang = localStorage.getItem("clubLang") || "ar";


// تطبيق اللغة
function applyLanguage(lang) {

  const isEnglish = lang === "en";

  // اتجاه الصفحة
  document.documentElement.lang = isEnglish ? "en" : "ar";
  document.documentElement.dir = isEnglish ? "ltr" : "rtl";

  // ترجمة كل العناصر التي تحمل data-i18n
  document.querySelectorAll("[data-i18n]").forEach(el => {

    const key = el.getAttribute("data-i18n");
    const translatedText = translations[lang]?.[key];

    if (translatedText !== undefined) {
      el.textContent = translatedText;
    }

  });

  // تغيير نص زر اللغة
  if (langToggle) {
    langToggle.textContent = translations[lang].langBtn;
  }

  // حفظ اللغة
  localStorage.setItem("clubLang", lang);

}


// تطبيق اللغة عند فتح الموقع
applyLanguage(currentLang);


// زر تغيير اللغة
if (langToggle) {

  langToggle.addEventListener("click", () => {

    currentLang = currentLang === "ar" ? "en" : "ar";

    applyLanguage(currentLang);

  });

}
