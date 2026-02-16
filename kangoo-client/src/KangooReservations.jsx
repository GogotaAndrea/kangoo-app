import React, { useEffect, useState } from "react";

const apiUrl = "http://localhost:5246/api/reservations";

export default function KangooReservations() {
  const user = JSON.parse(localStorage.getItem("user")); // ← preluare utilizator logat

  const [reservations, setReservations] = useState([]);
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    date: "",
    time: "",
    shoePairNumber: "",
  });

  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({});

  const fetchReservations = async () => {
    const res = await fetch(apiUrl);
    const data = await res.json();
    const filtered = data.filter((r) => r.email === user?.email); // ← filtrare rezervări utilizator
    setReservations(filtered);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        shoePairNumber: parseInt(form.shoePairNumber),
        status: "activa",
      }),
    });
    if (res.ok) {
      setForm({
        ...form,
        date: "",
        time: "",
        shoePairNumber: "",
      });
      fetchReservations();
    }
  };

  const handleDelete = async (id) => {
    await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
    fetchReservations();
  };

  const handleEdit = (res) => {
    setEditId(res.id);
    setEditForm({ ...res });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    await fetch(`${apiUrl}/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...editForm,
        shoePairNumber: parseInt(editForm.shoePairNumber),
      }),
    });
    setEditId(null);
    setEditForm({});
    fetchReservations();
  };

  const handleCancel = () => {
    setEditId(null);
    setEditForm({});
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  return (
    <div className="container mt-4">
      <h2>Formular de rezervare</h2>
      <form onSubmit={handleSubmit} className="row g-3 mb-4">
        <div className="col-md-6">
          <input
            type="text"
            className="form-control"
            value={form.name}
            readOnly // ← numele e read-only
          />
        </div>
        <div className="col-md-6">
          <input
            type="email"
            className="form-control"
            value={form.email}
            readOnly // ← email-ul e read-only
          />
        </div>
        <div className="col-md-4">
          <input
            type="date"
            className="form-control"
            required
            min={new Date(Date.now() + 86400000).toISOString().split("T")[0]} // doar de mâine încolo
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />
        </div>
        <div className="col-md-4">
          <select
            className="form-control"
            required
            value={form.time}
            onChange={(e) => setForm({ ...form, time: e.target.value })}
          >
            <option value="">Selectează ora</option>
            {[...Array(9)].map((_, i) => {
              const hour = 10 + i;
              const value = `${hour.toString().padStart(2, "0")}:00`;
              return (
                <option key={value} value={value}>
                  {value}
                </option>
              );
            })}
          </select>
        </div>

        <div className="col-md-4">
          <select
            className="form-control"
            required
            value={form.shoePairNumber}
            onChange={(e) =>
              setForm({ ...form, shoePairNumber: e.target.value })
            }
          >
            <option value="">Selectează mărimea</option>
            {[...Array(19)].map((_, i) => {
              const size = 30 + i;
              return (
                <option key={size} value={size}>
                  {size}
                </option>
              );
            })}
          </select>
        </div>

        <div className="col-12">
          <button type="submit" className="btn btn-primary">
            Rezervă
          </button>
        </div>
      </form>

      <h3>Rezervările tale</h3>
      <ul className="list-group">
        {reservations.map((r) => (
          <li key={r.id} className="list-group-item">
            {editId === r.id ? (
              <div className="row g-2 align-items-center">
                <div className="col-md-2">
                  <input
                    type="text"
                    className="form-control"
                    name="name"
                    value={editForm.name}
                    onChange={handleEditChange}
                  />
                </div>
                <div className="col-md-2">
                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    value={editForm.email}
                    onChange={handleEditChange}
                  />
                </div>
                <div className="col-md-2">
                  <input
                    type="date"
                    className="form-control"
                    name="date"
                    value={editForm.date}
                    onChange={handleEditChange}
                  />
                </div>
                <div className="col-md-2">
                  <input
                    type="time"
                    className="form-control"
                    name="time"
                    value={editForm.time}
                    onChange={handleEditChange}
                  />
                </div>
                <div className="col-md-1">
                  <input
                    type="number"
                    className="form-control"
                    name="shoePairNumber"
                    value={editForm.shoePairNumber}
                    onChange={handleEditChange}
                  />
                </div>
                <div className="col-md-3">
                  <button
                    className="btn btn-success btn-sm me-2"
                    onClick={handleSave}
                  >
                    Salvează
                  </button>
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={handleCancel}
                  >
                    Anulează
                  </button>
                </div>
              </div>
            ) : (
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <strong>{r.name}</strong> ({r.email})<br />
                  {r.date.split("T")[0]} la {r.time} – Ghete #{r.shoePairNumber}{" "}
                  – {r.status}
                </div>
                <div>
                  <button
                    className="btn btn-primary btn-sm me-2"
                    onClick={() => handleEdit(r)}
                  >
                    Modifică
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(r.id)}
                  >
                    Șterge
                  </button>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
