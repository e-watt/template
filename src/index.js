import "./style.css";
import loadHome from "./loadhome.js";
import loadMenu from "./loadmenu.js";
import loadContact from "./loadcontact.js";

const homeBtn = document.querySelector(".home");
const menuBtn = document.querySelector(".menu");
const contactBtn = document.querySelector(".contact")

const content = document.querySelector("div#content");

homeBtn.addEventListener("click", () => {
  content.innerHTML = "";
  loadHome();
});

menuBtn.addEventListener("click", () => {
  content.innerHTML = "";
  loadMenu();
});

contactBtn.addEventListener("click", () => {
  content.innerHTML = "";
  loadContact();
});

loadHome();