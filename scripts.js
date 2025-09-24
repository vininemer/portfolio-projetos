//Menu mobile com toggle de classe pra ir "pro lado"

const menuToggle = document.querySelector(".mobile-control");
const menu = document.querySelector(".mobile-menu");

menuToggle.addEventListener("click", () => {
  menu.classList.toggle("active");
});
