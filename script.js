/* ================= MOBILE MENU ================= */

const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");

hamburger.addEventListener("click", () => {
navMenu.classList.toggle("active");
});

navLinks.forEach(link => {

link.addEventListener("click", () => {
navMenu.classList.remove("active");
});

});

/* ================= ACTIVE NAVIGATION ================= */

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

let current = "";

sections.forEach(section => {

const sectionTop = section.offsetTop - 150;
const sectionHeight = section.offsetHeight;

if (
  window.scrollY >= sectionTop &&
  window.scrollY < sectionTop + sectionHeight
) {
  current = section.getAttribute("id");
}

});

navLinks.forEach(link => {

link.classList.remove("active");

if (link.getAttribute("href") === "#" + current) {
  link.classList.add("active");
}

});

});

/* ================= NAVBAR SCROLL ================= */

const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {

if (window.scrollY > 50) {

navbar.style.background = "rgba(7,11,18,0.96)";
navbar.style.boxShadow = "0 5px 30px rgba(0,0,0,.3)";

} else {

navbar.style.background = "rgba(7,11,18,0.82)";
navbar.style.boxShadow = "none";

}

});

/* ================= PROJECT BUTTONS ================= */

const projectButtons =
document.querySelectorAll(".project-btn");

projectButtons.forEach(button => {

button.addEventListener("click", () => {

const projectName =
  button.getAttribute("data-project");

alert(
  projectName +
  "\n\nProject details will be added soon!"
);

});

});

/* ================= CONTACT FORM ================= */

const contactForm =
document.getElementById("contactForm");

const formMessage =
document.getElementById("formMessage");

contactForm.addEventListener("submit", event => {

event.preventDefault();

const name =
document.getElementById("name").value.trim();

const email =
document.getElementById("email").value.trim();

const message =
document.getElementById("message").value.trim();

if (!name || !email || !message) {

formMessage.textContent =
  "Please fill in all fields.";

formMessage.style.color = "#ff5c7a";

return;

}

formMessage.textContent =
"Message submitted successfully!";

formMessage.style.color = "#00e676";

contactForm.reset();

});

/* ================= FOOTER YEAR ================= */

document.getElementById("year").textContent =
new Date().getFullYear();

/* ================= CONSOLE ================= */

console.log("🚀 Sainath's portfolio loaded successfully!");