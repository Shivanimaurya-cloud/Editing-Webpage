// Filter portfolio items
const filterButtons = document.querySelectorAll(".filter-btn");
const items = document.querySelectorAll(".portfolio-gallery .item");

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    // Remove active from all
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const category = btn.getAttribute("data-category");

    items.forEach(item => {
      if (category === "all" || item.classList.contains(category)) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});

// Contact form (basic functionality)
document.querySelector("form").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thank you! Your message has been sent.");
});
