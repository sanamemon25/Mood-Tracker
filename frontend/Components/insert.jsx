import React, { useState, useEffect } from "react";
import axios from "axios";
import "./insert.css"; // Imports your separate style configurations

function Insert() {
  const [mood, setMood] = useState("");
  const [note, setNote] = useState("");
  const [date, setDate] = useState("");
  const [moods, setMoods] = useState([]);
  
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  const API_URL = "http://localhost:5000/api/moods";

  const fetchMoods = async () => {
    try {
      const response = await axios.get(API_URL);
      setMoods(response.data);
    } catch (error) {
      console.error("Error fetching moods:", error);
    }
  };

  useEffect(() => {
    fetchMoods();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!mood || !date) {
      alert("Please select a mood and a date!");
      return;
    }

    try {
      if (isEditing) {
        await axios.put(`${API_URL}/${editId}`, { mood, note, date });
        setIsEditing(false);
        setEditId(null);
      } else {
        await axios.post(API_URL, { mood, note, date });
      }

      setMood("");
      setNote("");
      setDate("");
      fetchMoods();
    } catch (error) {
      console.error("Error saving mood entry:", error);
      alert("Failed to save the mood entry.");
    }
  };

  const handleEditClick = (entry) => {
    setIsEditing(true);
    setEditId(entry._id);
    setMood(entry.mood);
    setNote(entry.note);
    setDate(entry.date);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditId(null);
    setMood("");
    setNote("");
    setDate("");
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this log?")) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchMoods();
      } catch (error) {
        console.error("Error deleting mood:", error);
        alert("Failed to delete the entry.");
      }
    }
  };

  return (
    <div className="tracker-container">
      <h2 className="tracker-title">📝 Mood Tracker</h2>
      
      <form onSubmit={handleSubmit} className="mood-form">
        <div className="form-group">
          <label>Mood:</label>
          <select className="form-control" value={mood} onChange={(e) => setMood(e.target.value)}>
            <option value="">-- Select how you feel --</option>
            <option value="Happy">Happy 😊</option>
            <option value="Sad">Sad 😢</option>
            <option value="Anxious">Anxious 😰</option>
            <option value="Energetic">Energetic ⚡</option>
            <option value="Calm">Calm 🧘</option>
          </select>
        </div>

        <div className="form-group">
          <label>Note:</label>
          <input 
            className="form-control"
            type="text" 
            placeholder="Had a great day..." 
            value={note} 
            onChange={(e) => setNote(e.target.value)} 
          />
        </div>

        <div className="form-group">
          <label>Date:</label>
          <input 
            className="form-control"
            type="date" 
            value={date} 
            onChange={(e) => setDate(e.target.value)} 
          />
        </div>

        <div className="btn-group">
          <button type="submit" className={`btn ${isEditing ? 'btn-update' : 'btn-save'}`}>
            {isEditing ? "Update Mood 🔄" : "Save Mood"}
          </button>
          
          {isEditing && (
            <button type="button" onClick={handleCancelEdit} className="btn btn-cancel">
              Cancel
            </button>
          )}
        </div>
      </form>

      <hr />

      <div className="history-section">
        <h3>History Log</h3>
        {moods.length === 0 ? (
          <p className="no-data">No moods recorded yet.</p>
        ) : (
          <table className="mood-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Mood</th>
                <th>Note</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {moods.map((m) => (
                <tr key={m._id}>
                  <td>{m.date}</td>
                  <td>{m.mood}</td>
                  <td>{m.note}</td>
                  <td>
                    <div className="table-actions">
                      <button onClick={() => handleEditClick(m)} className="btn-table btn-edit">
                        Edit ✏️
                      </button>
                      <button onClick={() => handleDelete(m._id)} className="btn-table btn-delete">
                        Delete 🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Insert;