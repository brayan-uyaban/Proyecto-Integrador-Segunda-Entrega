document.addEventListener("DOMContentLoaded", () => {
  const root = document.getElementById("dashboard-page");
  if (!root) return;

  const tickets = Storage.getTickets();
  const users = Storage.getUsers();
  const open = tickets.filter((ticket) => ticket.status === "Abierto").length;
  const pending = tickets.filter((ticket) => ["En Proceso", "En Espera"].includes(ticket.status)).length;
  const resolved = tickets.filter((ticket) => ticket.status === "Resuelto").length;
  const high = tickets.filter((ticket) => ticket.priority === "Alta").length;
  const technicians = users.filter((user) => user.role === "Tecnico" && user.status === "Activo").length;

  const metrics = [
    { label: "Tickets Abiertos", value: open, icon: "fa-regular fa-folder-open", bg: "rgba(37,99,235,0.12)", color: "#2563eb" },
    { label: "Pendientes", value: pending, icon: "fa-regular fa-hourglass-half", bg: "rgba(245,158,11,0.12)", color: "#f59e0b" },
    { label: "Resueltos", value: resolved, icon: "fa-regular fa-circle-check", bg: "rgba(34,197,94,0.12)", color: "#16a34a" },
    { label: "Prioridad Alta", value: high, icon: "fa-solid fa-triangle-exclamation", bg: "rgba(239,68,68,0.12)", color: "#ef4444" },
    { label: "Tecnicos Activos", value: technicians, icon: "fa-solid fa-user-gear", bg: "rgba(168,85,247,0.12)", color: "#8b5cf6" }
  ];

  document.getElementById("metrics-grid").innerHTML = metrics.map((metric) => `
    <article class="metric-card">
      <span class="metric-icon" style="background:${metric.bg}; color:${metric.color}"><i class="${metric.icon}"></i></span>
      <div class="metric-copy">
        <h3>${metric.value}</h3>
        <span>${metric.label}</span>
      </div>
    </article>
  `).join("");

  document.getElementById("recent-tickets").innerHTML = tickets.slice(0, 6).map((ticket) => `
    <tr>
      <td>${ticket.id}</td>
      <td><a href="${UI.ticketLink(ticket.id)}">${ticket.title}</a></td>
      <td>${ticket.client}</td>
      <td>${UI.badge("priority", ticket.priority)}</td>
      <td>${UI.badge("status", ticket.status)}</td>
      <td>${ticket.technician}</td>
      <td>${UI.formatDateTime(ticket.createdAt)}</td>
    </tr>
  `).join("");

  const categoryMap = tickets.reduce((acc, ticket) => {
    acc[ticket.category] = (acc[ticket.category] || 0) + 1;
    return acc;
  }, {});

  const statusMap = tickets.reduce((acc, ticket) => {
    acc[ticket.status] = (acc[ticket.status] || 0) + 1;
    return acc;
  }, {});

  Charts.buildDoughnut(document.getElementById("category-chart"), Object.keys(categoryMap), Object.values(categoryMap));
  Charts.buildLine(document.getElementById("status-chart"), ["Lun", "Mar", "Mie", "Jue", "Vie", "Sab", "Dom"], [12, 24, 22, 31, 20, 19, 33], "Tickets por estado");
});
