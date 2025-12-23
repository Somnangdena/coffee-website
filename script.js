const navLinks = document.querySelectorAll(".nav-menu .nav-link");
const menuOpenbtn = document.querySelector("#menu-open-button");
const menuClosebtn = document.querySelector("#menu-close-button");

menuOpenbtn.addEventListener("click", () => {
  document.body.classList.toggle("show-mobile-menu");
});

menuClosebtn.addEventListener("click", () => menuOpenbtn.click());

navLinks.forEach(link =>{
    link.addEventListener("click", () => menuOpenbtn.click())
})

// Initialize swiper
const swiper = new Swiper(".slider-wrapper", {
  loop: true,
  grabCursor: true,
  spaceBetween: 25,
  // If we need pagination
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
    dynamicBullets: true,
  },

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  // Responsive breakpoints
  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },
});
