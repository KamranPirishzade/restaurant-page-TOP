import "./styles.css";
import hero from "./home";
import menuContainer from "./menu";
import aboutContainer from "./about";

const content = document.getElementById("content");

content.appendChild(hero);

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
    content.appendChild(menuContainer);
  });

document
  .querySelector("nav button:nth-of-type(3)")
  .addEventListener("click", () => {
    content.replaceChildren();
    content.appendChild(aboutContainer);
  });
