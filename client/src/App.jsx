import { useCallback, useEffect, useState } from "react";
import * as api from "./api/incidents";
import Stats from "./components/Stats";
import IncidentForm from "./components/IncidentForm";
import IncidentList from "./components/IncidentList";

export default function App() {
  const [incidents, setIncidents] = useState([]);
  const [stats, setStats] = useState(null);
  const [filters, setFilters] = useState({ status: "", severity: "" });
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadData = useCallback(async () => {
    try {
      const [list, summary] = await Promise.all([
        api.getIncidents(filters),
        api.getStats(),
      ]);
      setIncidents(list);
      setStats(summary);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Run a change, then refresh the screen
  const runAction = async (action) => {
    try {
      await action();
      await loadData();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  const handleSave = async (form) => {
    const saved = await runAction(() =>
      editing ? api.updateIncident(editing._id, form) : api.createIncident(form)
    );
    if (saved) setEditing(null);
    return saved;
  };

  const handleStatusChange = (id, status) =>
    runAction(() => api.updateIncident(id, { status }));

  const handleDelete = (id) => {
    if (window.confirm("Delete this incident?")) {
      runAction(() => api.deleteIncident(id));
      if (editing?._id === id) setEditing(null);
    }
  };

  const handleFilter = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

  return (
    <main>
      <h1>DevOps Incident Tracker</h1>
      {error && <p className="error" role="alert">{error}</p>}
      <Stats stats={stats} />

      <IncidentForm
        key={editing?._id ?? "new"}
        editing={editing}
        onSave={handleSave}
        onCancel={() => setEditing(null)}
      />

      <div className="actions">
        <select name="status" aria-label="Filter by status" value={filters.status} onChange={handleFilter}>
          <option value="">All statuses</option>
          <option>Open</option>
          <option>In Progress</option>
          <option>Resolved</option>
        </select>
        <select name="severity" aria-label="Filter by severity" value={filters.severity} onChange={handleFilter}>
          <option value="">All severities</option>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
          <option>Critical</option>
        </select>
      </div>

      {loading ? <p>Loading...</p> : (
        <IncidentList
          incidents={incidents}
          onStatusChange={handleStatusChange}
          onEdit={setEditing}
          onDelete={handleDelete}
        />
      )}
    </main>
  );
}