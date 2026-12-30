/*
  This file has 5 small parts:
  1. Greeting
  2. Dark mode
  3. Mobile menu
  4. Active menu link
  5. Footer year
*/


/* ===== 1. GREETING (changes with the time of day) ===== */

const greeting = document.getElementById("greeting");
const hour = new Date().getHours(); // a number from 0 to 23

if (hour < 12) {
  greeting.textContent = "Good morning, welcome!";
} else if (hour < 17) {
  greeting.textContent = "Good afternoon, welcome!";
} else {
  greeting.textContent = "Good evening, welcome!";
}


/* ===== 2. DARK MODE ===== */

const themeButton = document.getElementById("theme-toggle");

// Change the button label to match the current theme
function updateThemeButton() {
  if (document.body.classList.contains("dark-mode")) {
    themeButton.textContent = "Light";
    themeButton.setAttribute("aria-label", "Switch to light mode");
  } else {
    themeButton.textContent = "Dark";
    themeButton.setAttribute("aria-label", "Switch to dark mode");
  }
}

// When the page opens, use the saved theme
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
}
updateThemeButton();

// When the button is clicked, switch the theme and save it
themeButton.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }

  updateThemeButton();
});


/* ===== 3. MOBILE MENU ===== */

const menuButton = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

// Open the menu if it is closed, close it if it is open
menuButton.addEventListener("click", function () {
  navMenu.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", navMenu.classList.contains("open"));
});

function closeMenu() {
  navMenu.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}

// Close the menu after clicking a link
navLinks.forEach(function (link) {
  link.addEventListener("click", closeMenu);
});

// Close the menu with the Escape key
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeMenu();
  }
});


/* ===== 4. ACTIVE MENU LINK ===== */

const sections = document.querySelectorAll("main section");

function highlightLink() {
  let currentSection = "home";

  // Find the last section we have scrolled to
  sections.forEach(function (section) {
    if (window.scrollY >= section.offsetTop - 250) {
      currentSection = section.id;
    }
  });

  // At the bottom of the page, choose Contact
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
    currentSection = "contact";
  }

  navLinks.forEach(function (link) {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + currentSection) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", highlightLink);


/* ===== 5. FOOTER YEAR ===== */

document.getElementById("year").textContent = new Date().getFullYear();
