import { useState, useEffect } from "react";
import Modal from "react-modal";
import { FaTimesCircle, FaPen } from "react-icons/fa";
import WeeklyChart from "./components/WeeklyChart.jsx";
import OverallChart from "./components/OverallChart.jsx";
import "./App.css";

Modal.setAppElement("#root");

const STORAGE_KEY = "healthAndFitness";
const emptyForm = {
  date: "",
  calorieIntake: "",
  calorieBurned: "",
  description: "",
};

function loadRecords() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function App() {
  const [records, setRecords] = useState(loadRecords);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState(emptyForm);
  const [mode, setMode] = useState("add"); 
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  }, [records]);

  const openAddForm = () => {
    setMode("add");
    setEditingId(null);
    setFormData(emptyForm);
    setIsModalOpen(true);
  };

  const openEditForm = (record) => {
    setMode("edit");
    setEditingId(record.id);
    setFormData({
      date: record.date,
      calorieIntake: record.calorieIntake,
      calorieBurned: record.calorieBurned,
      description: record.description,
    });
    setIsModalOpen(true);
  };

  const closeForm = () => setIsModalOpen(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = {
      date: formData.date,
      calorieIntake: Number(formData.calorieIntake),
      calorieBurned: Number(formData.calorieBurned),
      description: formData.description,
    };

    if (mode === "edit") {
      setRecords(
        records.map((r) => (r.id === editingId ? { ...r, ...cleaned } : r))
      );
    } else {
      setRecords([...records, { id: Date.now(), ...cleaned }]);
    }
    closeForm();
  };

  const handleDelete = (id) => {
    setRecords(records.filter((r) => r.id !== id));
  };

  const cutoff = new Date(Date.now() - 6 * 24 * 60 * 60 * 1000)
    .toISOString()
    .split("T")[0];
  const weeklyData = records
    .filter((r) => r.date >= cutoff)
    .sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div className="container">
      <h1>Health And Fitness Tracker</h1>

      <div className="cards-wrapper">
        <div className="add-card">
          <h2>Update Today's Data</h2>
          <button className="add-btn" onClick={openAddForm}>
            + Add data
          </button>
        </div>
        {weeklyData.length > 0 && <WeeklyChart data={weeklyData} />}
      </div>

      <div className="transactions-wrapper">
        <div>
          <h2 className="section-title">Recent Health Statistics.</h2>
          {records.length === 0 ? (
            <p>No Progress to show!</p>
          ) : (
            records.map((r) => (
              <div className="record-card" key={r.id}>
                <div>
                  <p className="record-desc">{r.description}</p>
                  <p className="record-nums">
                    <span>{`Calories Intake = ${r.calorieIntake}`}</span>{" "}
                    <span>{`Calories Burned = ${r.calorieBurned}`}</span>
                  </p>
                </div>
                <div className="record-right">
                  <span className="record-date">{r.date}</span>
                  <button
                    className="icon-btn delete-btn"
                    aria-label="Delete record"
                    onClick={() => handleDelete(r.id)}
                  >
                    <FaTimesCircle />
                  </button>
                  <button
                    className="icon-btn edit-btn"
                    aria-label="Edit record"
                    onClick={() => openEditForm(r)}
                  >
                    <FaPen />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div>
          <h2 className="section-title">Overall Data:</h2>
          <OverallChart records={records} />
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onRequestClose={closeForm}
        className="modal"
        overlayClassName="overlay"
      >
        <h2 className="modal-title">
          {mode === "edit"
            ? "Let's see what you want to change!"
            : "How Much Net Calories did you take Today?"}
        </h2>
        <form onSubmit={handleSubmit}>
          <label>
            Date:
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Calorie Intake:
            <input
              type="number"
              name="calorieIntake"
              placeholder="Enter Today's Calorie Intake"
              value={formData.calorieIntake}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Calorie Burned:
            <input
              type="number"
              name="calorieBurned"
              placeholder="Enter Today's Calorie Burned"
              value={formData.calorieBurned}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Short Description:
            <input
              type="text"
              name="description"
              placeholder="Enter a short description"
              value={formData.description}
              onChange={handleChange}
              required
            />
          </label>
          <button type="submit" className="submit-btn">
            Submit
          </button>
          <button type="button" className="cancel-btn" onClick={closeForm}>
            Cancel
          </button>
        </form>
      </Modal>
    </div>
  );
}

export default App;