const STORAGE_KEY = "portfolio_lang";

const TRANSLATIONS = {
  id: {
    "page.title.home": "T. Radika – Portofolio",
    "page.title.videography": "Videografi – Radika",

    "profile.rolePrefix": "Saya",
    "profile.emailLabel": "Email",
    "profile.locationLabel": "Lokasi",
    "profile.downloadCv": "Unduh CV",

    "about.title": "Tentang Saya",
    "about.body":
      "Saya mahasiswa Ilmu Komputer yang senang membangun antarmuka web modern yang bersih dan mengeksplorasi bagaimana teknologi bisa menyelesaikan masalah nyata. Saya juga seorang content creator dengan minat di bidang fotografi dan videografi, dan senang mengabadikan momen sekreatif saya membangun proyek.",

    "exp.title": "Pengalaman",
    "exp.item1.role": "Asisten Praktikum – Pengenalan Pemrograman",
    "exp.item1.desc":
      "Mengevaluasi dan menilai tugas praktikum mahasiswa, mencakup penyusunan flowchart, kerapian format kode, dan penjelasan program.",
    "exp.item1.tag3": "Evaluasi Tugas",

    "exp.item2.role": "Anggota Tim Redesign UI/UX",
    "exp.item2.period": "Nov – Des 2026",
    "exp.item2.org": "UKM Rakanila (ukmrakanila.com) · Proyek IMK Kelompok 5B",
    "exp.item2.desc":
      "Berkolaborasi dalam tim beranggotakan 4 orang untuk merancang ulang antarmuka website melalui wawancara stakeholder, user persona, skenario pengguna, hingga storyboard di Figma.",
    "exp.item2.tag3": "Riset Pengguna",

    "exp.item3.role": "Content Creator & Videografer",
    "exp.item3.period": "2026 – Sekarang",
    "exp.item3.desc":
      "Memproduksi video edukasi singkat dari penulisan naskah, voiceover, hingga penyuntingan, serta mengembangkan dokumentasi fotografi dan videografi.",

    "skills.title": "Keahlian",
    "skills.group1": "Pemrograman & Web",
    "skills.group2": "Alat & Alur Kerja",
    "skills.group3": "Kreatif & Media",
    "skills.videography": "Videografi",
    "skills.photography": "Fotografi",
    "skills.videoEditing": "Editing Video",
    "skills.contentCreation": "Pembuatan Konten",

    "portfolio.title": "Portofolio Saya",
    "portfolio.check": "Lihat Detail →",
    "portfolio.video.title": "Videografi",
    "portfolio.video.desc": "Mengabadikan momen di event kampus dan organisasi.",
    "portfolio.cpp.title": "Proyek Dasar C++",
    "portfolio.cpp.desc":
      "Kumpulan program dasar C++, logika pemrograman, dan latihan praktikum.",
    "portfolio.web.title": "Pengembangan Web",
    "portfolio.web.desc":
      "Membangun landing page, portofolio, UI, dan proyek mini.",
    "portfolio.algo.title": "Algoritma",
    "portfolio.algo.desc":
      "Kumpulan latihan struktur data & analisis kompleksitas algoritma.",

    "video.back": "← Kembali ke Beranda",
    "video.title": "Videografi",
    "video.subtitle":
      "Kumpulan video highlight, promo organisasi, dan proyek storytelling pribadi.",
    "video.watch": "Tonton di Instagram →",
    "video.item1.title": "Highlight Event Kampus",
    "video.item1.meta": "2024 • 3 menit",
    "video.item1.desc":
      "Video highlight singkat yang merekam energi dan suasana acara besar kampus.",
    "video.item2.title": "Video Promo Organisasi",
    "video.item2.meta": "2024 • Promo",
    "video.item2.desc":
      "Video promosi singkat untuk memperkenalkan organisasi beserta kegiatannya.",
    "video.item3.title": "Film Pendek Pribadi",
    "video.item3.meta": "2023 • 1 menit",
    "video.item3.desc":
      "Proyek sinematik pribadi yang mengeksplorasi cahaya, warna, dan suasana.",
    "video.item5.meta": "2023 • 5 menit",
  },

  en: {
    "page.title.home": "T. Radika – Portfolio",
    "page.title.videography": "Videography – Radika",

    "profile.rolePrefix": "I'm a",
    "profile.emailLabel": "Email",
    "profile.locationLabel": "Location",
    "profile.downloadCv": "Download CV",

    "about.title": "About Me",
    "about.body":
      "I'm a Computer Science student who enjoys building clean, modern web interfaces and exploring how technology can solve real problems. I'm also a content creator with a passion for photography and videography, and I love capturing moments as creatively as I build projects.",

    "exp.title": "Experience",
    "exp.item1.role": "Programming Practicum Teaching Assistant",
    "exp.item1.desc":
      "Evaluated and graded student lab submissions covering flowcharts, code formatting, and program explanations.",
    "exp.item1.tag3": "Grading",

    "exp.item2.role": "UI/UX Redesign Team Member",
    "exp.item2.period": "Nov – Dec 2026",
    "exp.item2.org": "UKM Rakanila (ukmrakanila.com) · HCI Group Project 5B",
    "exp.item2.desc":
      "Collaborated in a 4-person team to redesign the website interface through stakeholder interviews, user personas, user scenarios, and Figma storyboards.",
    "exp.item2.tag3": "User Research",

    "exp.item3.role": "Content Creator & Videographer",
    "exp.item3.period": "2026 – Present",
    "exp.item3.desc":
      "Produced short educational videos from scripting and voiceover to editing, alongside photography and videography documentation.",

    "skills.title": "Skills",
    "skills.group1": "Programming & Web",
    "skills.group2": "Tools & Workflow",
    "skills.group3": "Creative & Media",
    "skills.videography": "Videography",
    "skills.photography": "Photography",
    "skills.videoEditing": "Video Editing",
    "skills.contentCreation": "Content Creation",

    "portfolio.title": "My Portfolio",
    "portfolio.check": "Go to Check →",
    "portfolio.video.title": "Videography",
    "portfolio.video.desc":
      "Capturing moments from campus events and student organizations.",
    "portfolio.cpp.title": "Basic C++ Projects",
    "portfolio.cpp.desc":
      "A collection of foundational C++ programs, logic exercises, and lab work.",
    "portfolio.web.title": "Web Development",
    "portfolio.web.desc":
      "Building landing pages, portfolios, UI layouts, and mini projects.",
    "portfolio.algo.title": "Algorithms",
    "portfolio.algo.desc":
      "Data structure exercises and algorithm complexity analysis.",

    "video.back": "← Back to Home",
    "video.title": "Videography",
    "video.subtitle":
      "A collection of video highlights, promos, and personal storytelling projects.",
    "video.watch": "Watch on Instagram →",
    "video.item1.title": "Campus Event Highlight",
    "video.item1.meta": "2024 • 3 min",
    "video.item1.desc":
      "Short highlight video capturing the energy and atmosphere of a major campus event.",
    "video.item2.title": "Organization Promo Video",
    "video.item2.meta": "2024 • Promo",
    "video.item2.desc":
      "A quick promotional video introducing the organization and its activities.",
    "video.item3.title": "Personal Short Film",
    "video.item3.meta": "2023 • 1 min",
    "video.item3.desc":
      "Cinematic personal project exploring light, color, and mood.",
    "video.item5.meta": "2023 • 5 min",
  },
};

const ROLE_LISTS = {
  id: ["Mahasiswa Ilmu Komputer", "Videografer", "Content Creator"],
  en: ["Computer Science Student", "Videographer", "Content Creator"],
};

function getSavedLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "id" || saved === "en") return saved;
  } catch {
    // Abaikan jika localStorage diblokir browser
  }
  return "id";
}

function applyLanguage(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.id;

  document.documentElement.lang = lang;

  const pageName = document.body.dataset.page;
  const titleKey = `page.title.${pageName}`;
  if (dict[titleKey]) {
    document.title = dict[titleKey];
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const isActive = btn.dataset.lang === lang;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Abaikan jika localStorage diblokir browser
  }

  document.dispatchEvent(new CustomEvent("languageChanged", { detail: { lang } }));
}

window.i18n = {
  getLang: getSavedLang,
  setLang: applyLanguage,
  getRoles: (lang) => ROLE_LISTS[lang] || ROLE_LISTS.id,
};

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  applyLanguage(getSavedLang());
});