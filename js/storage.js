const SEED_DATA = {
  currentUser: { id: "USR-1", name: "Juan Perez", email: "juan@empresa.com", role: "Administrador", avatar: "JP" },
  settings: { companyName: "Mi Empresa S.A.S", timezone: "(GMT-05:00) Bogota", language: "Español", theme: "light", slaHours: "8", security: "2FA opcional" },
  categories: [
    { id: "CAT-1", name: "Redes", description: "Incidencias relacionadas con conectividad, VPN o internet.", status: "Activo" },
    { id: "CAT-2", name: "Software", description: "Errores de aplicaciones empresariales o licencias.", status: "Activo" },
    { id: "CAT-3", name: "Hardware", description: "Problemas con equipos fisicos, impresoras o perifericos.", status: "Activo" },
    { id: "CAT-4", name: "Accesos", description: "Restablecimiento de credenciales y permisos de acceso.", status: "Activo" },
    { id: "CAT-5", name: "Otros", description: "Solicitudes generales o clasificacion pendiente.", status: "Activo" }
  ],
  users: [
    { id: "USR-1", name: "Juan Perez", email: "juan@empresa.com", role: "Administrador", status: "Activo", avatar: "JP" },
    { id: "USR-2", name: "Laura Gomez", email: "laura@empresa.com", role: "Tecnico", status: "Activo", avatar: "LG" },
    { id: "USR-3", name: "Carlos Rojas", email: "carlos@empresa.com", role: "Tecnico", status: "Activo", avatar: "CR" },
    { id: "USR-4", name: "Maria Vasquez", email: "maria@empresa.com", role: "Tecnico", status: "Inactivo", avatar: "MV" },
    { id: "USR-5", name: "David Torres", email: "david@empresa.com", role: "Tecnico", status: "Activo", avatar: "DT" },
    { id: "USR-6", name: "Ana Ruiz", email: "ana@empresa.com", role: "Cliente", status: "Activo", avatar: "AR" }
  ],
  tickets: [
    { id: "TK-1258", title: "No puedo acceder al correo corporativo", client: "Empresa ABC", priority: "Alta", status: "Abierto", category: "Accesos", technician: "Laura Gomez", createdAt: "2026-04-19T10:30:00", updatedAt: "2026-04-19T11:15:00", description: "El usuario reporta que no puede ingresar a su correo corporativo desde Outlook ni desde la web. Al intentar iniciar sesion, aparece un error de autenticacion.", attachments: ["error_outlook.png (120 KB)"], history: [{ date: "2026-04-19 10:30", author: "Juan Perez", action: "Ticket creado" }, { date: "2026-04-19 10:45", author: "Sistema", action: "Cambio de estado: Pendiente a Abierto" }, { date: "2026-04-19 11:05", author: "Laura Gomez", action: "Se asigno el ticket al tecnico" }], comments: [{ author: "Laura Gomez", message: "Estoy revisando las credenciales sincronizadas con Azure AD.", date: "2026-04-19 11:12" }] },
    { id: "TK-1257", title: "Problemas con la impresora de facturacion", client: "Soluciones S.A.S", priority: "Media", status: "En Proceso", category: "Hardware", technician: "Carlos Rojas", createdAt: "2026-04-19T09:50:00", updatedAt: "2026-04-19T10:15:00", description: "La impresora principal no completa los trabajos de impresion del area contable.", attachments: [], history: [], comments: [] },
    { id: "TK-1256", title: "Lentitud en el sistema contable", client: "Comercial del Norte", priority: "Media", status: "En Espera", category: "Software", technician: "Maria Vasquez", createdAt: "2026-04-18T14:30:00", updatedAt: "2026-04-18T16:45:00", description: "El ERP tarda mas de 20 segundos en cargar reportes financieros.", attachments: [], history: [], comments: [] },
    { id: "TK-1255", title: "Falla en la conexion a internet", client: "Constructora Fix", priority: "Alta", status: "Abierto", category: "Redes", technician: "Laura Gomez", createdAt: "2026-04-18T13:05:00", updatedAt: "2026-04-18T14:20:00", description: "Hay intermitencia de red en el piso administrativo.", attachments: [], history: [], comments: [] },
    { id: "TK-1254", title: "Necesito acceso a la carpeta compartida", client: "Distribuidora Silva", priority: "Baja", status: "Resuelto", category: "Accesos", technician: "Carlos Rojas", createdAt: "2026-04-18T11:40:00", updatedAt: "2026-04-18T12:10:00", description: "Usuario requiere permisos a carpeta de compras.", attachments: [], history: [], comments: [] },
    { id: "TK-1253", title: "Error al iniciar sesion en el ERP", client: "Logistica Express", priority: "Alta", status: "Abierto", category: "Software", technician: "David Torres", createdAt: "2026-04-17T15:30:00", updatedAt: "2026-04-17T17:05:00", description: "Error 403 al autenticar usuario administrativo.", attachments: [], history: [], comments: [] },
    { id: "TK-1252", title: "No funciona el escaner del area juridica", client: "Oficina Principal", priority: "Media", status: "En Proceso", category: "Hardware", technician: "Maria Vasquez", createdAt: "2026-04-17T09:25:00", updatedAt: "2026-04-17T10:10:00", description: "El escaner no es detectado por el equipo principal.", attachments: [], history: [], comments: [] }
  ]
};

const Storage = (() => {
  const DB_KEY = "assistti-db";
  const AUTH_KEY = "assistti-auth";
  const DETAIL_KEY = "assistti-selected-ticket";

  const clone = (value) => JSON.parse(JSON.stringify(value));
  const readDb = () => JSON.parse(localStorage.getItem(DB_KEY) || "null");
  const writeDb = (db) => localStorage.setItem(DB_KEY, JSON.stringify(db));

  const init = () => {
    if (!readDb()) {
      writeDb(clone(SEED_DATA));
    }
  };

  const getDb = () => {
    init();
    return readDb();
  };

  const setAuth = (user) => localStorage.setItem(AUTH_KEY, JSON.stringify(user));
  const getAuth = () => JSON.parse(localStorage.getItem(AUTH_KEY) || "null");
  const clearAuth = () => localStorage.removeItem(AUTH_KEY);

  const updateCollection = (key, updater) => {
    const db = getDb();
    db[key] = updater(clone(db[key]));
    writeDb(db);
    return db[key];
  };

  return {
    init,
    getDb,
    getAuth,
    setAuth,
    clearAuth,
    reset: () => writeDb(clone(SEED_DATA)),
    getTickets: () => clone(getDb().tickets),
    getTicketById: (id) => clone(getDb().tickets.find((ticket) => ticket.id === id)),
    saveTicket(ticket) {
      return updateCollection("tickets", (tickets) => {
        const exists = tickets.findIndex((item) => item.id === ticket.id);
        if (exists >= 0) {
          tickets[exists] = ticket;
          return tickets;
        }
        return [ticket, ...tickets];
      });
    },
    createTicket(payload) {
      const tickets = this.getTickets();
      const nextId = `TK-${1259 + tickets.length}`;
      const now = new Date().toISOString();
      const ticket = {
        id: nextId,
        createdAt: now,
        updatedAt: now,
        status: "Abierto",
        history: [{ date: new Date().toLocaleString("sv-SE").slice(0, 16), author: "Sistema", action: "Ticket creado" }],
        comments: [],
        attachments: payload.attachments || [],
        ...payload
      };
      this.saveTicket(ticket);
      localStorage.setItem(DETAIL_KEY, ticket.id);
      return ticket;
    },
    updateTicketStatus(id, status) {
      const ticket = this.getTicketById(id);
      if (!ticket) return null;
      ticket.history.unshift({
        date: new Date().toLocaleString("sv-SE").slice(0, 16),
        author: "Sistema",
        action: `Cambio de estado: ${ticket.status} a ${status}`
      });
      ticket.status = status;
      ticket.updatedAt = new Date().toISOString();
      this.saveTicket(ticket);
      return ticket;
    },
    addComment(id, message) {
      const ticket = this.getTicketById(id);
      if (!ticket) return null;
      const user = this.getAuth() || this.getDb().currentUser;
      ticket.comments.unshift({
        author: user.name,
        message,
        date: new Date().toLocaleString("sv-SE").slice(0, 16)
      });
      ticket.updatedAt = new Date().toISOString();
      this.saveTicket(ticket);
      return ticket;
    },
    getUsers: () => clone(getDb().users),
    saveUser(user) {
      return updateCollection("users", (users) => {
        const existing = users.findIndex((item) => item.id === user.id);
        if (existing >= 0) {
          users[existing] = user;
          return users;
        }
        const avatar = user.name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();
        return [{ ...user, avatar, id: `USR-${users.length + 1}` }, ...users];
      });
    },
    getCategories: () => clone(getDb().categories),
    saveCategory(category) {
      return updateCollection("categories", (categories) => {
        if (category.id) {
          return categories.map((item) => item.id === category.id ? category : item);
        }
        return [{ ...category, id: `CAT-${categories.length + 1}`, status: "Activo" }, ...categories];
      });
    },
    getSettings: () => clone(getDb().settings),
    saveSettings(settings) {
      const db = getDb();
      db.settings = { ...db.settings, ...settings };
      writeDb(db);
      return db.settings;
    },
    setSelectedTicket: (id) => localStorage.setItem(DETAIL_KEY, id),
    getSelectedTicket: () => localStorage.getItem(DETAIL_KEY)
  };
})();
