document.addEventListener("DOMContentLoaded", () => {
  const app = document.getElementById("app");
  if (!app) return;

  const message = document.createElement("div");
  message.className = "placeholder";
  message.textContent = "Your blank site is ready. Start building!";
  app.appendChild(message);
});


