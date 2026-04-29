document.addEventListener("DOMContentLoaded", () => {
  const tableBody = document.getElementById("tickets-table-body");
  const filtersForm = document.getElementById("tickets-filters");
  const detailRoot = document.getElementById("ticket-detail-page");
  const createForm = document.getElementById("create-ticket-form");

  const renderTable = () => {
    if (!tableBody) return;
    const formData = new FormData(filtersForm);
    const search = (formData.get("search") || "").toString().toLowerCase();
    const status = formData.get("status");
    const priority = formData.get("priority");
    const category = formData.get("category");
    const technician = formData.get("technician");

    const rows = Storage.getTickets().filter((ticket) => {
      return [ticket.id, ticket.title, ticket.client, ticket.technician].join(" ").toLowerCase().includes(search)
        && (!status || status === "Todos" || ticket.status === status)
        && (!priority || priority === "Todos" || ticket.priority === priority)
        && (!category || category === "Todos" || ticket.category === category)
        && (!technician || technician === "Todos" || ticket.technician === technician);
    });

    document.getElementById("tickets-count").textContent = `Mostrando ${Math.min(rows.length, 7)} de ${rows.length} tickets`;
    tableBody.innerHTML = rows.map((ticket) => `
      <tr>
        <td>${ticket.id}</td>
        <td><a href="${UI.ticketLink(ticket.id)}" data-ticket-link="${ticket.id}">${ticket.title}</a></td>
        <td>${ticket.client}</td>
        <td>${UI.badge("priority", ticket.priority)}</td>
        <td>${UI.badge("status", ticket.status)}</td>
        <td>${ticket.technician}</td>
        <td>${UI.formatDate(ticket.createdAt)}</td>
      </tr>
    `).join("") || `<tr><td colspan="7"><div class="empty-state">No hay tickets que coincidan con los filtros.</div></td></tr>`;
  };

  if (filtersForm) {
    filtersForm.addEventListener("input", renderTable);
    renderTable();
  }

  if (createForm) {
    const categorySelect = createForm.querySelector("[name='category']");
    const technicianSelect = createForm.querySelector("[name='technician']");
    categorySelect.innerHTML += Storage.getCategories().map((category) => `<option value="${category.name}">${category.name}</option>`).join("");
    technicianSelect.innerHTML += Storage.getUsers().filter((user) => user.role === "Tecnico").map((user) => `<option value="${user.name}">${user.name}</option>`).join("");

    createForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(createForm);
      const ticket = Storage.createTicket({
        title: formData.get("title"),
        description: formData.get("description"),
        category: formData.get("category"),
        priority: formData.get("priority"),
        client: formData.get("client"),
        technician: formData.get("technician"),
        attachments: formData.get("attachment") ? [formData.get("attachment").name || "adjunto"] : []
      });
      UI.toast("Ticket creado correctamente.");
      window.setTimeout(() => { window.location.href = UI.ticketLink(ticket.id); }, 500);
    });
  }

  if (detailRoot) {
    const ticketId = UI.getTicketId();
    const ticket = Storage.getTicketById(ticketId);
    if (!ticket) return;
    Storage.setSelectedTicket(ticket.id);

    document.getElementById("ticket-id").textContent = `${ticket.id} - ${ticket.title}`;
    document.getElementById("ticket-status-badge").innerHTML = UI.badge("status", ticket.status);
    document.getElementById("ticket-info").innerHTML = `
      <div class="form-grid">
        <div><strong>Cliente:</strong><div class="meta-text">${ticket.client}</div></div>
        <div><strong>Categoria:</strong><div class="meta-text">${ticket.category}</div></div>
        <div><strong>Prioridad:</strong><div class="meta-text">${ticket.priority}</div></div>
        <div><strong>Tecnico asignado:</strong><div class="meta-text">${ticket.technician}</div></div>
        <div><strong>Creado:</strong><div class="meta-text">${UI.formatDateTime(ticket.createdAt)}</div></div>
        <div><strong>Ultima actualizacion:</strong><div class="meta-text">${UI.formatDateTime(ticket.updatedAt)}</div></div>
      </div>
    `;
    document.getElementById("ticket-description").textContent = ticket.description;
    document.getElementById("ticket-attachments").innerHTML = ticket.attachments.length
      ? ticket.attachments.map((file) => `<span class="btn-secondary">${file}</span>`).join(" ")
      : `<span class="helper-text">No hay adjuntos para este ticket.</span>`;
    document.getElementById("ticket-history").innerHTML = ticket.history.map((item) => `
      <div class="timeline-item">
        <strong>${item.date}</strong>
        <span>${item.author}</span>
        <span>${item.action}</span>
      </div>
    `).join("");
    const comments = document.getElementById("ticket-comments");
    comments.innerHTML = ticket.comments.map((comment) => `
      <article class="mini-kpi">
        <strong>${comment.author}</strong>
        <div class="meta-text">${comment.date}</div>
        <p style="margin-top:10px;">${comment.message}</p>
      </article>
    `).join("") || `<div class="helper-text">Aun no hay comentarios.</div>`;

    document.getElementById("status-select").value = ticket.status;
    document.getElementById("status-form").addEventListener("submit", (event) => {
      event.preventDefault();
      const newStatus = document.getElementById("status-select").value;
      Storage.updateTicketStatus(ticket.id, newStatus);
      UI.toast("Estado actualizado.");
      window.location.reload();
    });

    document.getElementById("comment-form").addEventListener("submit", (event) => {
      event.preventDefault();
      const input = document.getElementById("comment-input");
      if (!input.value.trim()) return;
      Storage.addComment(ticket.id, input.value.trim());
      UI.toast("Comentario agregado.");
      window.location.reload();
    });
  }
});
