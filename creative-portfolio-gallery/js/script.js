const languageButton = document.querySelector(".language-toggle");
let currentLanguage = "th";

languageButton.addEventListener("click", () => {
  currentLanguage = currentLanguage === "th" ? "en" : "th";
  document.documentElement.lang = currentLanguage;
  document.querySelectorAll("[data-th][data-en]").forEach((element) => {
    element.innerHTML = element.dataset[currentLanguage];
  });
  languageButton.textContent = currentLanguage === "th" ? "EN" : "TH";
});

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "✕" : "☰";
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  });
});

// Gallery category filters
document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const category = button.dataset.filter;
    document.querySelectorAll(".photo-card").forEach((card) => {
      card.hidden = category !== "all" && card.dataset.category !== category;
    });
  });
});

// Basic deterrents only: these cannot prevent screenshots or developer-tool access.
document.querySelectorAll(".photo-wrap img").forEach((photo) => {
  photo.addEventListener("contextmenu", (event) => event.preventDefault());
  photo.addEventListener("dragstart", (event) => event.preventDefault());
});

const heroVideo = document.getElementById("hero-video");

if (heroVideo) {
  document.querySelectorAll(".video-select").forEach(button => {
    button.addEventListener("click", () => {
      const videoId = button.dataset.video;

      heroVideo.src =
        `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&controls=1&playsinline=1&rel=0`;

      document.querySelectorAll(".video-select").forEach(btn => {
        btn.classList.remove("active");
      });

      button.classList.add("active");
    });
  });
}


let lastScrollY = window.scrollY;
let ticking = false;

window.addEventListener("scroll", () => {
  if (ticking) return;

  ticking = true;

  requestAnimationFrame(() => {
    const header = document.querySelector(".site-header");

    if (header) {
      const currentScrollY = window.scrollY;
      const difference = currentScrollY - lastScrollY;

      if (currentScrollY <= 50) {
        header.classList.remove("nav-hidden");
      } 
      else if (difference > 5) {
        // เลื่อนลง: ซ่อน Navbar
        header.classList.add("nav-hidden");
      } 
      else if (difference < -5) {
        // เลื่อนขึ้น: แสดง Navbar
        header.classList.remove("nav-hidden");
      }

      lastScrollY = currentScrollY;
    }

    ticking = false;
  });
}, { passive: true });
