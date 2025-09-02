const hero = document.createElement("div");
hero.classList.add("hero");
const heroText = document.createElement("div");
heroText.classList.add("heroText");

const beforeTitle = document.createElement("h3");
beforeTitle.textContent = "THE ULTIMATE";

const title = document.createElement("h1");
title.textContent = "Burger Club";

const subtitle = document.createElement("p");
subtitle.textContent = "Savor the Flavor, Join the Club!";

heroText.appendChild(beforeTitle);
heroText.appendChild(title);
heroText.appendChild(subtitle);

hero.appendChild(heroText);
const heroImg = document.createElement("img");
heroImg.setAttribute(
  "src",
  "https://purepng.com/public/uploads/large/purepng.com-burgersandwhichfoodbreadcaviarburgerdelicious-21526117698ci2tq.png"
);

heroImg.setAttribute("alt", "Burger");

hero.appendChild(heroImg);

export default hero;
