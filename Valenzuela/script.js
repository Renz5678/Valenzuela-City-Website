const container = document.querySelector(".home-content");
const sections = container.querySelectorAll("section");

container.addEventListener("scroll", () => {
  sections.forEach(section => {
    const rect = section.getBoundingClientRect();

    if (rect.top < window.innerHeight - 100) {
      section.classList.add("visible");
    }
  });
});
