import Incident from "../models/Incident.js";

const FIELDS = ["title", "description", "service", "severity", "status", "assignee"];

// Accept only the fields a user is allowed to change
const pickFields = (body = {}) =>
  Object.fromEntries(FIELDS.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]));

const notFound = (res) => res.status(404).json({ message: "Incident not found" });

// Record the time when an incident is resolved
const saveIncident = (incident) => {
  if (incident.isModified("status")) {
    incident.resolvedAt = incident.status === "Resolved" ? new Date() : null;
  }
  return incident.save(); // also runs validation
};

export const getIncidents = async (req, res) => {
  const { status, severity } = req.query;
  const filter = {};
  if (status) filter.status = status;
  if (severity) filter.severity = severity;
  res.json(await Incident.find(filter).sort({ createdAt: -1 }));
};

export const getIncident = async (req, res) => {
  const incident = await Incident.findById(req.params.id);
  if (!incident) return notFound(res);
  res.json(incident);
};

export const createIncident = async (req, res) => {
  const incident = new Incident(pickFields(req.body));
  res.status(201).json(await saveIncident(incident));
};

export const updateIncident = async (req, res) => {
  const incident = await Incident.findById(req.params.id);
  if (!incident) return notFound(res);
  incident.set(pickFields(req.body));
  res.json(await saveIncident(incident));
};

export const deleteIncident = async (req, res) => {
  const incident = await Incident.findByIdAndDelete(req.params.id);
  if (!incident) return notFound(res);
  res.json({ message: "Incident deleted" });
};

export const getStats = async (req, res) => {
  const incidents = await Incident.find();
  const count = (status) => incidents.filter((i) => i.status === status).length;
  const resolved = incidents.filter((i) => i.resolvedAt);
  const totalMs = resolved.reduce((sum, i) => sum + (i.resolvedAt - i.createdAt), 0);

  res.json({
    total: incidents.length,
    open: count("Open"),
    inProgress: count("In Progress"),
    resolved: count("Resolved"),
    avgResolutionHours: resolved.length
      ? Number((totalMs / resolved.length / 3600000).toFixed(2))
      : 0,
  });
};