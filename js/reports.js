document.addEventListener("DOMContentLoaded", () => {
  const root = document.getElementById("reports-page");
  if (!root) return;

  const tickets = Storage.getTickets();
  const metrics = {
    total: tickets.length,
    openRate: Math.round((tickets.filter((ticket) => ticket.status === "Abierto").length / tickets.length) * 100),
    resolvedRate: Math.round((tickets.filter((ticket) => ticket.status === "Resuelto").length / tickets.length) * 100),
    highPriority: tickets.filter((ticket) => ticket.priority === "Alta").length
  };

  document.getElementById("reports-kpis").innerHTML = `
    <div class="mini-kpi"><strong>${metrics.total}</strong><div class="meta-text">Tickets registrados</div></div>
    <div class="mini-kpi"><strong>${metrics.openRate}%</strong><div class="meta-text">Abiertos actualmente</div></div>
    <div class="mini-kpi"><strong>${metrics.resolvedRate}%</strong><div class="meta-text">Resolucion efectiva</div></div>
  `;

  const categoryMap = tickets.reduce((acc, ticket) => ({ ...acc, [ticket.category]: (acc[ticket.category] || 0) + 1 }), {});
  Charts.buildDoughnut(document.getElementById("reports-category-chart"), Object.keys(categoryMap), Object.values(categoryMap));
  Charts.buildLine(document.getElementById("reports-line-chart"), ["Lun", "Mar", "Mie", "Jue", "Vie", "Sab", "Dom"], [15, 28, 23, 36, 24, 22, 32], "Tickets por dia");
});
