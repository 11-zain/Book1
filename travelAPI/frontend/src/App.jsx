import { useState, useEffect } from "react";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8001";

export default function App() {
  const [destinations, setDestinations] = useState([]);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Form states
  const [cityName, setCityName] = useState("");
  const [country, setCountry] = useState("");
  const [status, setStatus] = useState("Wishlist");
  const [year, setYear] = useState("");
  const [comments, setComments] = useState("");

  // 1. READ (All or Filtered) - GET /destinations
  const fetchDestinations = async (selectedStatus = filter) => {
    setLoading(true);
    setError("");
    try {
      const url = selectedStatus
        ? `${API_URL}/destinations?status=${selectedStatus}`
        : `${API_URL}/destinations`;
      const res = await fetch(url);
      const data = await res.json();
      if (data.success) {
        setDestinations(data.data);
      }
    } catch (err) {
      setError("Could not connect to FastAPI. Make sure uvicorn is running on port 8001.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDestinations(filter);
  }, [filter]);

  // 2. CREATE - POST /destinations
  const handleAdd = async (e) => {
    e.preventDefault();
    setError("");

    const payload = {
      city_name: cityName.trim(),
      country: country.trim(),
      status,
      year: year ? parseInt(year, 10) : null,
      comments: comments.trim() || null,
    };

    try {
      const res = await fetch(`${API_URL}/destinations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.detail || data.message || "Failed to add destination.");
        return;
      }

      setCityName("");
      setCountry("");
      setStatus("Wishlist");
      setYear("");
      setComments("");
      fetchDestinations(filter);
    } catch (err) {
      setError("Network error while adding destination.");
    }
  };

  // 3. UPDATE Status - PUT /destinations/{id}
  const handleStatusChange = async (id, newStatus) => {
    setError("");
    try {
      const res = await fetch(`${API_URL}/destinations/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        fetchDestinations(filter);
      }
    } catch (err) {
      setError("Failed to update status.");
    }
  };

  // 4. DELETE - DELETE /destinations/{id}
  const handleDelete = async (id) => {
    setError("");
    try {
      const res = await fetch(`${API_URL}/destinations/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        fetchDestinations(filter);
      }
    } catch (err) {
      setError("Failed to delete destination.");
    }
  };

  return (
    <main>
      <h1>✈️ TravelAPI </h1>
      <p>
         Travel-log for 11zain. Tracking cities{" "}
        <strong>Visited</strong>, <strong>Planning</strong> next, and a massive{" "}
        <strong>Wishlist</strong>. Memories to remember.
      </p>

      {error && <p role="alert">{error}</p>}

      {/* Add Destination Form */}
      <section>
        <h2>Add New Destination</h2>
        <form onSubmit={handleAdd}>
          <label>
            City Name
            <input
              type="text"
              placeholder="e.g. Kyoto"
              value={cityName}
              onChange={(e) => setCityName(e.target.value)}
              required
            />
          </label>

          <label>
            Country
            <input
              type="text"
              placeholder="e.g. Japan"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              required
            />
          </label>

          <label>
            Status
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="Wishlist">#Wishlist</option>
              <option value="Planning">#Planning</option>
              <option value="Visited">#Visited</option>
            </select>
          </label>

          <label>
            Year (Optional)
            <input
              type="number"
              placeholder="2000 - 2100"
              min="2000"
              max="2100"
              value={year}
              onChange={(e) => setYear(e.target.value)}
            />
          </label>

          <label>
            Comments (Optional, max 260 chars)
            <input
              type="text"
              placeholder="Must-try food, highlights..."
              maxLength="260"
              value={comments}
              onChange={(e) => setComments(e.target.value)}
            />
          </label>

          <button type="submit" disabled={loading}>
            Add Destination
          </button>
        </form>
      </section>

      {/* Filter & Destinations List */}
      <section>
        <h2>My Destinations</h2>
        <div>
          {["", "Wishlist", "Planning", "Visited"].map((tab) => (
            <button
              key={tab || "All"}
              onClick={() => setFilter(tab)}
              disabled={filter === tab}
            >
              {tab ? `#${tab}` : "All Destinations"}
            </button>
          ))}
        </div>

        {loading ? (
          <p>Loading destinations...</p>
        ) : destinations.length === 0 ? (
          <p>No destinations found for this view.</p>
        ) : (
          <ul>
            {destinations.map((item) => (
              <li key={item.id}>
                <strong>
                  {item.city_name}, {item.country}
                </strong>{" "}
                {item.year && `(${item.year})`} — <em>#{item.status}</em>
                {item.comments && <div>“{item.comments}”</div>}
                <div>
                  <select
                    value={item.status}
                    onChange={(e) => handleStatusChange(item.id, e.target.value)}
                  >
                    <option value="Wishlist">Wishlist</option>
                    <option value="Planning">Planning</option>
                    <option value="Visited">Visited</option>
                  </select>
                  <button onClick={() => handleDelete(item.id)}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
