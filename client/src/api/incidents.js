const BASE_URL = "http://localhost:5000/api/incidents";

// One place for all backend calls and error handling
async function request(path = "", options = {}) {
  let response;
  try {
    response = await fetch(BASE_URL + path, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch {
    throw new Error("Cannot reach the server. Is the backend running?");
  }

  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Request failed");
  return data;
}

export const getIncidents = (filters) =>
  request(`?${new URLSearchParams(filters)}`);
export const getStats = () => request("/stats");
export const createIncident = (incident) =>
  request("", { method: "POST", body: JSON.stringify(incident) });
export const updateIncident = (id, changes) =>
  request(`/${id}`, { method: "PATCH", body: JSON.stringify(changes) });
export const deleteIncident = (id) => request(`/${id}`, { method: "DELETE" });