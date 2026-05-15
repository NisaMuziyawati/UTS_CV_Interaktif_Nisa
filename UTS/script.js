// Typing effect
const typingText = document.getElementById("typingText");

if (typingText) {
  const text = typingText.dataset.text;
  let index = 0;

  function typeWriter() {
    if (index < text.length) {
      typingText.textContent += text.charAt(index);
      index++;
      setTimeout(typeWriter, 100);
    }
  }

  typeWriter();
}

// Dark mode + localStorage
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("portfolio-theme", "dark");
    themeToggle.textContent = "☀️";
  } else {
    localStorage.setItem("portfolio-theme", "light");
    themeToggle.textContent = "🌙";
  }
});