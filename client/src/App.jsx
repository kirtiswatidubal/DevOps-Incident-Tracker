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
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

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

  // Hide the success message after 3 seconds
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(""), 3000);
    return () => clearTimeout(timer);
  }, [message]);

  // Run a change, refresh the screen and show a success message
  const runAction = async (action, successText) => {
    try {
      await action();
      await loadData();
      setMessage(successText);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  const handleSave = async (form) => {
    const saved = await runAction(
      () => (editing ? api.updateIncident(editing._id, form) : api.createIncident(form)),
      editing ? "Incident updated" : "Incident reported"
    );
    if (saved) setEditing(null);
    return saved;
  };

  const handleStatusChange = (id, status) =>
    runAction(() => api.updateIncident(id, { status }), `Status changed to ${status}`);

  const handleDelete = (id) => {
    if (window.confirm("Delete this incident?")) {
      runAction(() => api.deleteIncident(id), "Incident deleted");
      if (editing?._id === id) setEditing(null);
    }
  };

  const handleFilter = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

  // Search works on the incidents already loaded
  const visibleIncidents = incidents.filter((incident) =>
    [incident.title, incident.service, incident.assignee]
      .join(" ")
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  );

  return (
    <>
      <header className="topbar">
        <h1>DevOps Incident Tracker</h1>
        <p>Report, assign and resolve service issues</p>
      </header>

      <main>
        {error && <p className="error" role="alert">{error}</p>}
        {message && <p className="toast" role="status">{message}</p>}

        <Stats
          stats={stats}
          activeStatus={filters.status}
          onSelect={(status) => setFilters({ ...filters, status })}
        />

        <div className="layout">
          <IncidentForm
            key={editing?._id ?? "new"}
            editing={editing}
            onSave={handleSave}
            onCancel={() => setEditing(null)}
          />

          <section>
            <div className="toolbar">
              <input type="search" aria-label="Search incidents" placeholder="Search title, service or assignee"
                value={search} onChange={(e) => setSearch(e.target.value)} />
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
                incidents={visibleIncidents}
                onStatusChange={handleStatusChange}
                onEdit={setEditing}
                onDelete={handleDelete}
              />
            )}
          </section>
        </div>
      </main>
    </>
  );
}