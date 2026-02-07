const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", (e) => {
  navLinks.classList.toggle("open");

  const isOpen = navLinks.classList.contains("open");
  menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
});

navLinks.addEventListener("click", (e) => {
  navLinks.classList.remove("open");
  menuBtnIcon.setAttribute("class", "ri-menu-line");
});

const scrollRevealOption = {
  distance: "50px",
  origin: "bottom",
  duration: 1000,
};

ScrollReveal().reveal(".about__container .section__header", {
  ...scrollRevealOption,
});
ScrollReveal().reveal(".about__container .section__description", {
  ...scrollRevealOption,
  delay: 500,
  interval: 500,
});
ScrollReveal().reveal(".about__container img", {
  ...scrollRevealOption,
  delay: 1500,
});

ScrollReveal().reveal(".service__container .section__header", {
  ...scrollRevealOption,
});
ScrollReveal().reveal(".service__container .section__description", {
  ...scrollRevealOption,
  delay: 500,
});
ScrollReveal().reveal(".service__card", {
  duration: 1000,
  delay: 1000,
  interval: 500,
});

const swiper = new Swiper(".swiper", {
  loop: true,
  pagination: {
    el: ".swiper-pagination",
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

// Add hover functionality to navigation arrows
const nextButton = document.querySelector(".swiper-button-next");
const prevButton = document.querySelector(".swiper-button-prev");

let nextTimeout, prevTimeout;

nextButton.addEventListener("mouseenter", () => {
  nextTimeout = setTimeout(() => {
    swiper.slideNext();
    updatePagination();
  }, 500); // 500ms delay before changing slide
});

nextButton.addEventListener("mouseleave", () => {
  clearTimeout(nextTimeout);
});

prevButton.addEventListener("mouseenter", () => {
  prevTimeout = setTimeout(() => {
    swiper.slidePrev();
    updatePagination();
  }, 500); // 500ms delay before changing slide
});

prevButton.addEventListener("mouseleave", () => {
  clearTimeout(prevTimeout);
});

// Function to update pagination bullets
function updatePagination() {
  const bullets = document.querySelectorAll('.swiper-pagination-bullet');
  const activeIndex = swiper.realIndex;
  
  bullets.forEach((bullet, index) => {
    bullet.classList.remove('swiper-pagination-bullet-active');
    if (index === activeIndex) {
      bullet.classList.add('swiper-pagination-bullet-active');
    }
  });
}

ScrollReveal().reveal(".blog__content .section__header", {
  ...scrollRevealOption,
});
ScrollReveal().reveal(".blog__content h4", {
  ...scrollRevealOption,
  delay: 500,
});
ScrollReveal().reveal(".blog__content p", {
  ...scrollRevealOption,
  delay: 1000,
});
ScrollReveal().reveal(".blog__content .blog__btn", {
  ...scrollRevealOption,
  delay: 1500,
});

const instagram = document.querySelector(".instagram__flex");

Array.from(instagram.children).forEach((item) => {
  const duplicateNode = item.cloneNode(true);
  duplicateNode.setAttribute("aria-hidden", true);
  instagram.appendChild(duplicateNode);
});

// Heart color changing functionality
const hearts = document.querySelectorAll('.footer__socials a');

hearts.forEach(heart => {
  heart.addEventListener('click', (e) => {
    e.preventDefault();
    heart.classList.toggle('rose-heart');
  });
});

// Birthday card functionality
const birthdayCard = document.getElementById('birthdayCard');
const closeBirthdayBtn = document.getElementById('closeBirthdayBtn');

// Show birthday card on page load
document.addEventListener('DOMContentLoaded', function() {
  // Birthday card is already visible by default
  // Add some extra sparkle effects
  setTimeout(() => {
    birthdayCard.style.animation = 'gradientShift 3s ease infinite, birthdayPulse 2s ease-in-out infinite';
  }, 100);
});

// Close birthday card when button is clicked
closeBirthdayBtn.addEventListener('click', function() {
  birthdayCard.classList.add('hidden');
  setTimeout(() => {
    birthdayCard.style.display = 'none';
  }, 1000);
});

// Translation functionality
const translateBtn = document.getElementById('translateBtn');
let isArabic = false;

translateBtn.addEventListener('click', () => {
  isArabic = !isArabic;
  
  // Update button text
  translateBtn.textContent = isArabic ? 'English' : 'Traduire';
  translateBtn.classList.toggle('active', isArabic);
  
  // Translate all elements with data attributes
  const elementsToTranslate = document.querySelectorAll('[data-en][data-ar]');
  
  elementsToTranslate.forEach(element => {
    if (isArabic) {
      element.textContent = element.getAttribute('data-ar');
      element.classList.add('arabic-text');
    } else {
      element.textContent = element.getAttribute('data-en');
      element.classList.remove('arabic-text');
    }
  });
});
