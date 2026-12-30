const STATUSES = ["Open", "In Progress", "Resolved"];

export default function IncidentList({ incidents, onStatusChange, onEdit, onDelete }) {
  if (incidents.length === 0) return <p>No incidents found.</p>;

  return (
    <ul className="list">
      {incidents.map((incident) => (
        <li className="card" key={incident._id}>
          <h3>
            {incident.title}
            <span className={`badge ${incident.severity}`}>{incident.severity}</span>
          </h3>
          <p>
            Service: {incident.service} | Assignee: {incident.assignee || "Unassigned"}
          </p>
          {incident.description && <p>{incident.description}</p>}
          <small>Reported: {new Date(incident.createdAt).toLocaleString()}</small>
          <div className="actions">
            <select
              aria-label="Status"
              value={incident.status}
              onChange={(e) => onStatusChange(incident._id, e.target.value)}
            >
              {STATUSES.map((status) => <option key={status}>{status}</option>)}
            </select>
            <button onClick={() => onEdit(incident)}>Edit</button>
            <button onClick={() => onDelete(incident._id)}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
}