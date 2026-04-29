const App = (() => {
  const protectedPages = ["dashboard", "tickets", "create-ticket", "ticket-detail", "users", "reports", "categories", "settings"];
  const currentPage = document.body.dataset.page;
  const isProtected = protectedPages.includes(currentPage);

  const navItems = [
    { key: "dashboard", label: "Dashboard", href: "dashboard.html", icon: "fa-solid fa-house" },
    { key: "tickets", label: "Tickets", href: "tickets.html", icon: "fa-solid fa-ticket" },
    { key: "create-ticket", label: "Crear Ticket", href: "create-ticket.html", icon: "fa-regular fa-pen-to-square" },
    { key: "users", label: "Usuarios", href: "users.html", icon: "fa-regular fa-user" },
    { key: "technicians", label: "Tecnicos", href: "users.html?role=Tecnico", icon: "fa-solid fa-user-gear" },
    { key: "reports", label: "Reportes", href: "reports.html", icon: "fa-regular fa-chart-bar" },
    { key: "categories", label: "Categorias", href: "categories.html", icon: "fa-regular fa-folder-open" },
    { key: "settings", label: "Configuracion", href: "settings.html", icon: "fa-solid fa-gear" }
  ];

  const ensureSession = () => {
    Storage.init();
    if (isProtected && !Storage.getAuth()) {
      window.location.href = "login.html";
    }
    if (currentPage === "login" && Storage.getAuth()) {
      window.location.href = "dashboard.html";
    }
  };

  const renderSidebar = () => {
    const mount = document.getElementById("sidebar");
    if (!mount) return;
    mount.className = "sidebar";
    const items = navItems.map((item) => {
      const active = currentPage === item.key || (item.key === "technicians" && UI.queryParam("role") === "Tecnico");
      return `<a class="nav-link ${active ? "active" : ""}" href="${item.href}"><i class="${item.icon}"></i><span>${item.label}</span></a>`;
    }).join("");

    mount.innerHTML = `
      <div class="sidebar-header">
        <a class="brand" href="dashboard.html">
          <span class="brand-logo"><img src="assets/logo/assistti-mark.svg" alt="AssistTi"></span>
          <span class="brand-copy">
            <h1>AssistTi</h1>
            <p>Help desk empresarial</p>
          </span>
        </a>
      </div>
      <nav class="nav-section">${items}</nav>
      <div class="sidebar-footer">
        <a class="nav-link logout-link" href="#" id="logout-link"><i class="fa-solid fa-arrow-right-from-bracket"></i><span>Cerrar sesion</span></a>
      </div>
    `;
  };

  const renderTopbar = () => {
    const mount = document.getElementById("topbar");
    if (!mount) return;
    const user = Storage.getAuth() || Storage.getDb().currentUser;
    const settings = Storage.getSettings();
    document.body.classList.toggle("dark-mode", settings.theme === "dark");
    mount.className = "topbar";
    mount.innerHTML = `
      <div class="topbar-panel">
        <div class="topbar-left">
          <button class="icon-btn" id="sidebar-toggle" aria-label="Abrir menu"><i class="fa-solid fa-bars"></i></button>
          <label class="searchbar">
            <i class="fa-solid fa-magnifying-glass"></i>
            <input id="global-search" type="search" placeholder="Buscar tickets, usuarios, categorias...">
          </label>
        </div>
        <div class="topbar-right">
          <button class="icon-btn"><i class="fa-regular fa-bell"></i></button>
          <button class="icon-btn" id="theme-toggle" aria-label="Cambiar tema"><i class="fa-regular fa-moon"></i></button>
          <div class="profile-chip">
            <span class="avatar">${user.avatar || user.name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase()}</span>
            <div>
              <strong>${user.name}</strong>
              <div class="meta-text">${user.role}</div>
            </div>
          </div>
        </div>
      </div>
    `;
  };

  const bindGlobalEvents = () => {
    document.addEventListener("click", (event) => {
      if (event.target.closest("#logout-link")) {
        event.preventDefault();
        Storage.clearAuth();
        window.location.href = "login.html";
      }

      if (event.target.closest("#sidebar-toggle")) {
        document.body.classList.toggle("sidebar-open");
      }

      if (event.target.closest("#theme-toggle")) {
        const current = Storage.getSettings().theme === "dark" ? "light" : "dark";
        Storage.saveSettings({ theme: current });
        document.body.classList.toggle("dark-mode", current === "dark");
      }
    });
  };

  const initIndex = () => {
    if (currentPage === "index") {
      window.location.replace(Storage.getAuth() ? "dashboard.html" : "login.html");
    }
  };

  return {
    init() {
      ensureSession();
      initIndex();
      renderSidebar();
      renderTopbar();
      bindGlobalEvents();
    }
  };
})();

document.addEventListener("DOMContentLoaded", App.init);
