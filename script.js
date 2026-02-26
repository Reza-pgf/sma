// ===== DOM Elements =====
const navbar = document.querySelector(".navbar");
const navLinks = document.querySelector(".nav-links");
const menuToggle = document.querySelector(".menu-toggle");
const audioControl = document.getElementById("audioControl");
const bgm = document.getElementById("bgm");

// ===== Mobile Menu Toggle =====
menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("active");
  navLinks.classList.toggle("active");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("active");
    navLinks.classList.remove("active");
  });
});

// ===== Navbar Scroll Effect =====
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// ===== Audio Control =====
let isPlaying = false;

// Try to autoplay music on page load
window.addEventListener("load", () => {
  bgm
    .play()
    .then(() => {
      isPlaying = true;
      audioControl.innerHTML = '<i class="fas fa-pause"></i>';
    })
    .catch((e) => {
      console.log("Autoplay blocked, user needs to click");
      isPlaying = false;
    });
});

audioControl.addEventListener("click", () => {
  if (isPlaying) {
    bgm.pause();
    audioControl.innerHTML = '<i class="fas fa-music"></i>';
  } else {
    bgm.play().catch((e) => console.log("Audio autoplay blocked"));
    audioControl.innerHTML = '<i class="fas fa-pause"></i>';
  }
  isPlaying = !isPlaying;
});

// ===== Scroll Reveal Animation =====
function initRevealAnimations() {
  const reveals = document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-up");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    },
    { threshold: 0.1 },
  );

  reveals.forEach((el) => observer.observe(el));
}

window.addEventListener("load", initRevealAnimations);
window.addEventListener("scroll", initRevealAnimations);

// ===== Smooth Scroll for Navigation =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// ===== Slideshow Gallery =====
const slides = document.querySelectorAll(".slide");
const indicators = document.querySelectorAll(".indicator");
const prevBtn = document.querySelector(".slide-nav.prev");
const nextBtn = document.querySelector(".slide-nav.next");
let currentSlide = 0;
let slideInterval;

function showSlide(index) {
  // Remove active class from all slides
  slides.forEach((slide) => slide.classList.remove("active"));
  indicators.forEach((ind) => ind.classList.remove("active"));

  // Add active class to current slide
  slides[index].classList.add("active");
  indicators[index].classList.add("active");
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
}

function startSlideshow() {
  slideInterval = setInterval(nextSlide, 3000); // Change every 3 seconds
}

function stopSlideshow() {
  clearInterval(slideInterval);
}

// Auto advance slides
startSlideshow();

// Navigation buttons
if (nextBtn) {
  nextBtn.addEventListener("click", () => {
    stopSlideshow();
    nextSlide();
    startSlideshow();
  });
}

if (prevBtn) {
  prevBtn.addEventListener("click", () => {
    stopSlideshow();
    prevSlide();
    startSlideshow();
  });
}

// Indicator clicks
indicators.forEach((indicator, index) => {
  indicator.addEventListener("click", () => {
    stopSlideshow();
    currentSlide = index;
    showSlide(currentSlide);
    startSlideshow();
  });
});

// Pause on hover
const slideshowContainer = document.querySelector(".slideshow-container");
if (slideshowContainer) {
  slideshowContainer.addEventListener("mouseenter", stopSlideshow);
  slideshowContainer.addEventListener("mouseleave", startSlideshow);
}

// ===== Typewriter Effect =====
const typedText = document.getElementById("typed-text");
const messages = [
  "Ingatkah kamu saat pertama kali kita bertemu di halaman sekolah itu? Wajah yang kemudian menjadi keluarga.",
  "Kita pernah tertawa sampai sakit perut, menangis bersama, dan saling mendukung.",
  "Walau sekarang kita masing-masing berjalan di jalan yang berbeda, kenangan ini akan selalu terukir di hati.",
  "Terima kasih sudah menjadi bagian dari perjalanan hidupku. Setiap detik adalah harta berharga.",
  "Persahabatan kita akan selalu terhubung. Sampai jumpa lagi, teman-teman!",
];

let messageIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 80;

function typeWriter() {
  if (!typedText) return;

  const currentMessage = messages[messageIndex];

  if (isDeleting) {
    typedText.textContent = currentMessage.substring(0, charIndex - 1);
    charIndex--;
    typeSpeed = 40;
  } else {
    typedText.textContent = currentMessage.substring(0, charIndex + 1);
    charIndex++;
    typeSpeed = 80;
  }

  if (!isDeleting && charIndex === currentMessage.length) {
    isDeleting = true;
    typeSpeed = 2000;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    messageIndex = (messageIndex + 1) % messages.length;
    typeSpeed = 500;
  }

  setTimeout(typeWriter, typeSpeed);
}

// Start typewriter when section is in view
const messagesSection = document.getElementById("messages");
if (messagesSection) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          typeWriter();
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 },
  );

  observer.observe(messagesSection);
}

// ===== Loading Animation =====
window.addEventListener("load", () => {
  document.body.style.opacity = "0";
  document.body.style.transition = "opacity 0.5s ease";
  setTimeout(() => {
    document.body.style.opacity = "1";
  }, 100);
});

console.log("SMA Negeri 1 Pining Kelas IPS - Angkatan 2024");
console.log("Made with love for our school memories");
