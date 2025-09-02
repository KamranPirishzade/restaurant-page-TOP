import "./styles.css";
import hero from "./home";
import menu from "./menu";

const content = document.getElementById("content");

document
  .querySelector("nav button:first-of-type")
  .addEventListener("click", () => {
    content.replaceChildren();
    content.appendChild(hero);
  });

document
  .querySelector("nav button:nth-of-type(2)")
  .addEventListener("click", () => {
    content.replaceChildren();
    content.appendChild(menu);
  });
