// script.js

// Select all theme buttons and body
const themeButtons = document.querySelectorAll(".theme-btn");
const body = document.body;

// 🔹 Load saved theme if exists
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  body.className = savedTheme;
}

// 🔹 Add click event to all theme buttons
themeButtons.forEach(button => {
  button.addEventListener("click", () => {
    const theme = button.id;

    // Apply selected theme
    body.className = theme;

    // Add glow animation effect
    body.classList.add("glow");
    setTimeout(() => body.classList.remove("glow"), 1200);

    // Save theme to localStorage
    localStorage.setItem("theme", theme);
  });
});
