const aboutContainer = document.createElement("div");
aboutContainer.classList.add("aboutContainer");

const aboutTextDiv = document.createElement("div");
aboutTextDiv.classList.add("aboutText");

const aboutHeading = document.createElement("h2");
aboutHeading.classList.add("aboutHeading");
aboutHeading.textContent = "About us";
aboutContainer.appendChild(aboutHeading);

const aboutText = document.createElement("p");

aboutText.textContent = `Welcome to Burger Haven, the home of juicy, handcrafted burgers. 
We believe a great burger starts with fresh ingredients, 
soft buns, and unique flavors that bring people together. 
From our signature beef patties to creative veggie options, 
our mission is simple: serve happiness in every bite.`;

aboutTextDiv.appendChild(aboutText);
aboutContainer.appendChild(aboutTextDiv);

const staffContainer = document.createElement("div");
staffContainer.classList.add("staffContainer");

const staffGrid = document.createElement("div");
staffGrid.classList.add("staffGrid");

const staffHeading = document.createElement("h2");
staffHeading.classList.add("staffGridHeading");

staffHeading.textContent = "Our Team";

staffContainer.appendChild(staffHeading);
staffContainer.appendChild(staffGrid);

const staffMembers = [
  {
    name: "Mike Johnson",
    role: "Head Grill Master",
    description:
      "Mike has perfected the art of grilling patties to smoky, juicy perfection.",
    img: "https://content-images.weber.com/content/Dan-Cooper-Head-Shot-5-small.jpg?auto=compress,format&w=1000&fit=max",
  },
  {
    name: "Emily Davis",
    role: "Sous Chef",
    description:
      "Emily adds a creative twist to classic burgers with fresh toppings and sauces.",
    img: "https://www.totaljobs.com/advice/wp-content/uploads/Sous-Chef-job-description_5719402.jpg",
  },
  {
    name: "Carlos Ramirez",
    role: "Restaurant Manager",
    description:
      "Carlos ensures every guest enjoys a fun, family-friendly burger experience.",
    img: "https://img.freepik.com/premium-photo/male-restaurant-manager-standing-with-arms-crossed_107420-20626.jpg",
  },
  {
    name: "Lily Chen",
    role: "Pastry & Shakes Specialist",
    description:
      "Lily makes the milkshakes and desserts that perfectly complement our burgers.",
    img: "https://www.iot.edu/wp-content/uploads/2024/08/IMG_9098-e1723226543911-1024x698.jpeg",
  },
  {
    name: "Jake Thompson",
    role: "Service Captain",
    description:
      "Jake leads the front-of-house team with a smile, making sure orders arrive hot and fresh.",
    img: "https://soundlinesgroup.com/wp-content/uploads/2023/07/Captain-Waiter.jpg",
  },
];

function createStaffMember(member) {
  const staffMemberDiv = document.createElement("div");
  staffMemberDiv.classList.add("staffMember");
  const img = document.createElement("img");
  img.setAttribute("src", member.img);
  img.setAttribute("alt", member.name);
  const staffName = document.createElement("h2");
  staffName.textContent = member.name;
  const role = document.createElement("h3");
  role.textContent = member.role;
  const desc = document.createElement("p");
  desc.textContent = member.description;
  staffMemberDiv.appendChild(img);
  staffMemberDiv.appendChild(staffName);
  staffMemberDiv.appendChild(role);
  staffMemberDiv.appendChild(desc);

  return staffMemberDiv;
}

staffMembers.forEach((member) => {
  staffGrid.appendChild(createStaffMember(member));
});

aboutContainer.appendChild(staffContainer);

export default aboutContainer;
