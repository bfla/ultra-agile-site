const themeToggle = document.querySelector(".theme-toggle");

themeToggle.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("light");
  themeToggle.setAttribute("aria-pressed", String(isLight));
  themeToggle.textContent = isLight ? "Dark mode" : "Light mode";
});
