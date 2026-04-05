const animatedSections = document.querySelectorAll(".section, .hero-content");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, {
  threshold: 0.15
});

animatedSections.forEach((section) => {
  section.classList.add("fade-in");
  observer.observe(section);
});
