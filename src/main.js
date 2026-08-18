import "./style.css";


// ========================================
// CURRENT YEAR
// ========================================

const year = document.querySelector("#year");

year.textContent = new Date().getFullYear();


// ========================================
// NAVBAR BACKGROUND WHEN SCROLLING
// ========================================

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }

});


// ========================================
// MOBILE MENU
// ========================================

const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {

  nav.classList.toggle("active");

});


// CLOSE MENU AFTER CLICKING A LINK

const navLinks = document.querySelectorAll(".nav a");

navLinks.forEach((link) => {

  link.addEventListener("click", () => {
    nav.classList.remove("active");
  });

});


// ========================================
// SCROLL REVEAL ANIMATION
// ========================================

const elementsToReveal = document.querySelectorAll(
  ".project, .service, .intro-content, .about-left, .about-right"
);

elementsToReveal.forEach((element) => {
  element.classList.add("reveal");
});


const observer = new IntersectionObserver(

  (entries) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {

        entry.target.classList.add("visible");

        observer.unobserve(entry.target);

      }

    });

  },

  {
    threshold: 0.15,
  }

);


elementsToReveal.forEach((element) => {

  observer.observe(element);

});

// ========================================
// PROJECT DATA
// ========================================

const projects = [

  {
    title: "Elevated Residential Project",
    location: "Masantol, Pampanga",
    client: "Canilao",
    service: "Design and Supervision",
    image: "/images/project-1.jpg"
  },

  {
    title: "Two Storey Residential",
    location: "Novaliches, QC",
    client: "Usi",
    service: "Design Build",
    image: "/images/project-2.jpg"
  },

  {
    title: "Two Storey Residence",
    location: "Apalit, Pampanga",
    client: "Jao",
    service: "Design Build",
    image: "/images/project-3.jpg"
  },

  {
    title: "Modern Industrial Apartment",
    location: "Orani, Bataan",
    client: "D&A Residences",
    service: "Interior Design / Design Build",
    image: "/images/project-4.jpg"
  },

  {
    title: "Three Bedroom Bungalow",
    location: "Orani, Bataan",
    client: "Gandia",
    service: "Design Only",
    image: "/images/project-5.jpg"
  },

  {
    title: "3 Unit Low Cost Apartment",
    location: "Taguig City",
    client: "RPD Fire Corp",
    service: "Design and Project Management",
    image: "/images/project-6.jpg"
  },

  {
    title: "Airbnb Townhouse Conversion",
    location: "Balanga City, Bataan",
    client: "D&A Residences",
    service: "Facade Enhancement / Interior Design / Supervision",
    image: "/images/project-7.jpg"
  },

  {
    title: "Vacation House",
    location: "Tagaytay Highlands, Cavite",
    client: "Duro",
    service: "Design Only",
    image: "/images/project-8.jpg"
  },

  {
    title: "4 Unit 3 Storey Townhouse",
    location: "Valenzuela City",
    client: "RPD",
    service: "Design Build",
    image: "/images/project-9.jpg"
  }

];


// ========================================
// DISPLAY PROJECTS
// ========================================

const projectsContainer = document.querySelector(
  "#projects-container"
);

projects.forEach((project, index) => {

  const projectElement = document.createElement("article");

  projectElement.classList.add("project");

  projectElement.innerHTML = `

    <div class="project-image">

      <img
        src="${project.image}"
        alt="${project.title}"
      >

      <div class="project-overlay">
        <span>View Project</span>
      </div>

    </div>


    <div class="project-info">

      <div>

        <h3>${project.title}</h3>

        <p>${project.location}</p>

      </div>

      <span>
        ${String(index + 1).padStart(2, "0")}
      </span>

    </div>


    <div class="project-details">
      <span>${project.service}</span>
    </div>

  `;

  projectsContainer.appendChild(projectElement);

});