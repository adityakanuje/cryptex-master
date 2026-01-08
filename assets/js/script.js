'use strict';



/**
 * add event on element
 */

const addEventOnElem = function (elem, type, callback) {
  if (elem.length > 1) {
    for (let i = 0; i < elem.length; i++) {
      elem[i].addEventListener(type, callback);
    }
  } else {
    elem.addEventListener(type, callback);
  }
}



/**
 * navbar toggle
 */

const navbar = document.querySelector("[data-navbar]");
const navbarLinks = document.querySelectorAll("[data-nav-link]");
const navToggler = document.querySelector("[data-nav-toggler]");

const toggleNavbar = function () {
  navbar.classList.toggle("active");
  navToggler.classList.toggle("active");
  document.body.classList.toggle("active");
}

addEventOnElem(navToggler, "click", toggleNavbar);

const closeNavbar = function () {
  navbar.classList.remove("active");
  navToggler.classList.remove("active");
  document.body.classList.remove("active");
}

addEventOnElem(navbarLinks, "click", closeNavbar);



/**
 * header active
 */

const header = document.querySelector("[data-header]");

const activeHeader = function () {
  if (window.scrollY > 300) {
    header.classList.add("active");
  } else {
    header.classList.remove("active");
  }
}

addEventOnElem(window, "scroll", activeHeader);



/**
 * toggle active on add to fav
 */

const addToFavBtns = document.querySelectorAll("[data-add-to-fav]");

const toggleActive = function () {
  this.classList.toggle("active");
}

addEventOnElem(addToFavBtns, "click", toggleActive);



/**
 * scroll revreal effect
 */

const sections = document.querySelectorAll("[data-section]");

const scrollReveal = function () {
  for (let i = 0; i < sections.length; i++) {
    if (sections[i].getBoundingClientRect().top < window.innerHeight / 1.5) {
      sections[i].classList.add("active");
    } else {
      sections[i].classList.remove("active");
    }
  }
}

addEventOnElem(window, "scroll", scrollReveal);

/**
 * theme toggle
 */

const themeToggler = document.querySelector("[data-theme-toggler]");
const body = document.body;

const toggleTheme = function () {
  body.classList.toggle("dark-mode");
  const icon = themeToggler.querySelector("i");
  if (body.classList.contains("dark-mode")) {
    icon.className = "fas fa-sun";
    localStorage.setItem("theme", "dark");
  } else {
    icon.className = "fas fa-moon";
    localStorage.setItem("theme", "light");
  }
}

if (themeToggler) {
  addEventOnElem(themeToggler, "click", toggleTheme);
}

// Load saved theme
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  body.classList.add("dark-mode");
  if (themeToggler) {
    themeToggler.querySelector("i").className = "fas fa-sun";
  }
}

// Force redirect to home page on load
(function() {
  // Immediately remove hash and scroll to top
  if (window.location.hash) {
    window.location.hash = '';
  }
  window.scrollTo(0, 0);

  // Also handle on DOM ready
  document.addEventListener('DOMContentLoaded', function() {
    if (window.location.hash) {
      window.location.hash = '';
    }
    window.scrollTo(0, 0);
  });

  // Handle on window load
  window.addEventListener('load', function() {
    if (window.location.hash) {
      window.location.hash = '';
    }
    window.scrollTo(0, 0);
  });
})();

// Prevent hash navigation on initial load
window.addEventListener('hashchange', function(e) {
  // Only allow hash changes after initial load
  setTimeout(function() {
    if (window.location.hash && document.readyState === 'complete') {
      // Allow normal navigation after page is fully loaded
      return;
    }
    // Remove hash for initial load
    window.location.hash = '';
    window.scrollTo(0, 0);
  }, 100);
});