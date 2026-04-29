const UI = (() => {
  const formatDate = (value) => new Intl.DateTimeFormat("es-CO", { day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(value));
  const formatDateTime = (value) => new Intl.DateTimeFormat("es-CO", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(value));
  const slug = (text) => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "-");
  const ticketLink = (id) => `ticket-detail.html?id=${encodeURIComponent(id)}`;
  const avatar = (name) => name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();
  const badge = (type, value) => `<span class="badge badge-${type}-${slug(value)}">${value}</span>`;
  const toast = (message) => {
    const node = document.createElement("div");
    node.className = "toast";
    node.textContent = message;
    document.body.appendChild(node);
    window.setTimeout(() => node.remove(), 2800);
  };
  const queryParam = (key) => new URLSearchParams(window.location.search).get(key);
  const getTicketId = () => queryParam("id") || Storage.getSelectedTicket();
  const renderUserAvatar = (name) => `<span class="avatar">${avatar(name)}</span>`;

  return { formatDate, formatDateTime, badge, toast, queryParam, getTicketId, ticketLink, renderUserAvatar };
})();
