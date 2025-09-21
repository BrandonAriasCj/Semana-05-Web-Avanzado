const TicketService = require("../services/TicketService");
const NotificationService = require("../services/NotificationService");
const service = new TicketService();
const notificationService = new NotificationService();

exports.create = (req, res) => {
  const ticket = service.createTicket(req.body);
  res.status(201).json(ticket);
};

exports.list = (req, res) => {
  const { page, limit } = req.query;
  
  // If pagination parameters are provided, use paginated response
  if (page !== undefined || limit !== undefined) {
    const result = service.listPaginated(page, limit);
    res.status(200).json(result);
  } else {
    // Default behavior: return all tickets
    res.status(200).json(service.list());
  }
};

exports.assign = (req, res) => {
  const { id } = req.params;
  const { user } = req.body;
  const ticket = service.assignTicket(id, user);
  if (!ticket) return res.status(404).json({ error: "Ticket no encontrado" });
  res.status(200).json(ticket);
};

exports.changeStatus = (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const ticket = service.changeStatus(id, status);
  if (!ticket) return res.status(404).json({ error: "Ticket no encontrado" });
  res.status(200).json(ticket);
};

exports.delete = (req, res) => {
  try {
    service.deleteTicket(req.params.id);
    res.json({ message: "Ticket eliminado correctamente" });
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

exports.getNotifications = (req, res) => {
  const { id } = req.params;
  
  // Verify that the ticket exists first
  const ticket = service.list().find(t => t.id === id);
  if (!ticket) {
    return res.status(404).json({ error: "Ticket no encontrado" });
  }
  
  // Get notifications for this ticket
  const notifications = notificationService.getByTicketId(id);
  
  res.status(200).json({
    ticketId: id,
    ticketTitle: ticket.title,
    notifications: notifications
  });
};
