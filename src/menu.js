const menuContainer = document.createElement("div");

menuContainer.classList.add("menuContainer");

const heading = document.createElement("h1");
heading.textContent = "Our Menu";
heading.classList.add("menuHeading");
menuContainer.appendChild(heading);

const menuGrid = document.createElement("div");
menuGrid.classList.add("menu");
menuContainer.appendChild(menuGrid);

function createMenuItem(burger) {
  const burgerItem = document.createElement("div");
  burgerItem.classList.add("menuItem");
  const title = document.createElement("h2");
  const subTitle = document.createElement("p");
  const price = document.createElement("p");
  title.textContent = burger.title;
  subTitle.textContent = burger.subtitle;
  price.textContent = burger.price;
  const burgerTextDiv = document.createElement("div");

  burgerTextDiv.appendChild(title);
  burgerTextDiv.appendChild(subTitle);
  burgerTextDiv.appendChild(price);

  const image = document.createElement("img");
  image.classList.add("menuImg");
  image.setAttribute("src", burger.img);
  image.setAttribute("alt", burger.title);
  burgerItem.appendChild(burgerTextDiv);
  burgerItem.appendChild(image);

  return burgerItem;
}

const burgers = [
  {
    title: "Classic Burger",
    subtitle: "Beef patty, lettuce, tomato, cheese",
    price: "$5.99",
    img: "https://images.themodernproper.com/production/posts/2016/ClassicCheeseBurger_9.jpg?w=1200&h=1200&q=60&fm=jpg&fit=crop&dm=1749310239&s=463b18fc3bb51dc5d96e866c848527c4",
  },
  {
    title: "Cheese Burger",
    subtitle: "Extra cheese, pickles, onions",
    price: "$6.49",
    img: "https://www.sargento.com/assets/Uploads/Recipe/Image/cheddarbaconcheeseburger__FocusFillWyIwLjAwIiwiMC4wMCIsODAwLDQ3OF0_CompressedW10.jpg",
  },
  {
    title: "Chicken Burger",
    subtitle: "Grilled chicken, mayo, lettuce",
    price: "$6.99",
    img: "https://www.recipetineats.com/tachyon/2023/09/Crispy-fried-chicken-burgers_5.jpg",
  },
  {
    title: "Veggie Burger",
    subtitle: "Plant-based patty, avocado, sprouts",
    price: "$5.49",
    img: "https://www.noracooks.com/wp-content/uploads/2023/04/veggie-burgers-1-2.jpg",
  },
  {
    title: "BBQ Bacon Burger",
    subtitle: "Beef, bacon, BBQ sauce, cheddar",
    price: "$7.49",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEF5dyEVDftCDMnbf3NiY8WNXwZ9_aM37HCA&s",
  },
];

burgers.forEach((burger) => {
  menuGrid.appendChild(createMenuItem(burger));
});

export default menuContainer;
