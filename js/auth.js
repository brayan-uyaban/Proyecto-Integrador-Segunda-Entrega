document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("login-form");
  if (!loginForm) return;

  Storage.init();

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(loginForm);
    const email = formData.get("email").toString().trim();
    const password = formData.get("password").toString().trim();

    if (!email || !password) {
      UI.toast("Completa el usuario y la contraseña.");
      return;
    }

    const user = Storage.getUsers().find((item) => item.email.toLowerCase() === email.toLowerCase()) || Storage.getDb().currentUser;
    Storage.setAuth(user);
    window.location.href = "dashboard.html";
  });
});
