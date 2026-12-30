import { useState } from "react";

const EMPTY = { title: "", service: "", severity: "Low", assignee: "", description: "" };

export default function IncidentForm({ editing, onSave, onCancel }) {
  const [form, setForm] = useState(() =>
    Object.fromEntries(
      Object.entries(EMPTY).map(([key, value]) => [key, editing?.[key] ?? value])
    )
  );
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault(); // stop the page from reloading
    setSaving(true);
    const saved = await onSave(form);
    if (saved && !editing) setForm(EMPTY);
    setSaving(false);
  };

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>{editing ? "Edit incident" : "Report incident"}</h2>
      <input name="title" placeholder="Title" value={form.title}
        onChange={handleChange} maxLength={100} required />
      <input name="service" placeholder="Service (e.g. payments)" value={form.service}
        onChange={handleChange} required />
      <select name="severity" value={form.severity} onChange={handleChange}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
        <option>Critical</option>
      </select>
      <input name="assignee" placeholder="Assignee" value={form.assignee}
        onChange={handleChange} />
      <textarea name="description" placeholder="Description" value={form.description}
        onChange={handleChange} maxLength={1000} />
      <div className="actions">
        <button disabled={saving}>{saving ? "Saving..." : "Save"}</button>
        {editing && <button type="button" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}