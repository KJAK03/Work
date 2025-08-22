document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.querySelector(".toggle-pass");
  const passwordInput = document.getElementById("password");
  const form = document.getElementById("loginForm");

  toggleBtn.addEventListener("click", () => {
    if (passwordInput.type === "password") {
      passwordInput.type = "text";
      toggleBtn.textContent = "🙈";
    } else {
      passwordInput.type = "password";
      toggleBtn.textContent = "👁";
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Logged in! (demo)");
  });
});
