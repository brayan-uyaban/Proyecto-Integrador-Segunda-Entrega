document.addEventListener("DOMContentLoaded", () => {
  const usersRoot = document.getElementById("users-page");
  const categoriesRoot = document.getElementById("categories-page");
  if (usersRoot) {
    const tbody = document.getElementById("users-table-body");
    const form = document.getElementById("user-filters");
    const create = document.getElementById("user-create-form");

    const renderUsers = () => {
      const params = new FormData(form);
      const roleFilter = UI.queryParam("role") || params.get("role");
      const stateFilter = params.get("status");
      const search = (params.get("search") || "").toString().toLowerCase();
      const rows = Storage.getUsers().filter((user) => {
        return `${user.name} ${user.email}`.toLowerCase().includes(search)
          && (!roleFilter || roleFilter === "Todos" || user.role === roleFilter)
          && (!stateFilter || stateFilter === "Todos" || user.status === stateFilter);
      });

      tbody.innerHTML = rows.map((user) => `
        <tr>
          <td>${user.name}</td>
          <td>${user.email}</td>
          <td>${user.role}</td>
          <td>${user.status === "Activo" ? '<span class="badge badge-active">Activo</span>' : '<span class="badge badge-priority-media">Inactivo</span>'}</td>
          <td>
            <div class="table-actions">
              <button class="icon-btn" title="Editar"><i class="fa-regular fa-pen-to-square"></i></button>
              <button class="icon-btn" title="Ver"><i class="fa-regular fa-eye"></i></button>
              <button class="icon-btn" title="Estado"><i class="fa-solid fa-shield-halved"></i></button>
            </div>
          </td>
        </tr>
      `).join("");
    };

    form.addEventListener("input", renderUsers);
    renderUsers();

    create.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(create);
      Storage.saveUser({
        name: data.get("name"),
        email: data.get("email"),
        role: data.get("role"),
        status: data.get("status")
      });
      UI.toast("Usuario guardado.");
      create.reset();
      renderUsers();
    });
  }

  if (categoriesRoot) {
    const tbody = document.getElementById("categories-table-body");
    const form = document.getElementById("category-form");
    const renderCategories = () => {
      tbody.innerHTML = Storage.getCategories().map((category) => `
        <tr>
          <td>${category.name}</td>
          <td>${category.description}</td>
          <td><span class="badge badge-active">${category.status}</span></td>
          <td>
            <div class="table-actions">
              <button class="icon-btn"><i class="fa-regular fa-pen-to-square"></i></button>
              <button class="icon-btn"><i class="fa-regular fa-eye"></i></button>
            </div>
          </td>
        </tr>
      `).join("");
    };
    renderCategories();

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      Storage.saveCategory({
        name: data.get("name"),
        description: data.get("description")
      });
      UI.toast("Categoria agregada.");
      form.reset();
      renderCategories();
    });
  }
});
