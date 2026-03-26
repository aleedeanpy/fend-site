const navSlide = () => {
  const burger = document.querySelector(".burger");
  const nav = document.querySelector(".nav-links");
  const navLinks = document.querySelectorAll(".nav-links li");

  burger.addEventListener("click", () => {
    nav.classList.toggle("nav-active");

    navLinks.forEach((link, index) => {
      if (link.style.animation) {
        link.style.animation = "";
      } else {
        link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
      }
    });

    burger.classList.toggle("toggle");
  });
};

navSlide();

const aboutLink = document.getElementById("about-link");
const aboutDiv = document.getElementById("about-div");
const closeBtn = document.getElementById("close-btn");

aboutLink.addEventListener("click", (e) => {
  e.preventDefault();
  aboutDiv.style.display = "block";
});

function closeAbout() {
  aboutDiv.style.display = "none";
  console.log('About Div closed');
}

const searchInput = document.getElementById("search-input");
const courseList = document.getElementById("course-container");
const courseItems = courseList.querySelectorAll(".course-card");

searchInput.addEventListener("input", (e) => {
  const searchTerm = e.target.value.toLowerCase();
  
  courseItems.forEach((item) => {
    const courseName = item.textContent.toLowerCase();
    if (courseName.includes(searchTerm)) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
});
