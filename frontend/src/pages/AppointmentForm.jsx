import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/client";

export default function AppointmentForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    visitorName: "",
    visitorPhone: "",
    staffAssigned: "",
    date: "",
    time: "",
    purpose: "",
    notes: "",
  });
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    try {
      await api.post("/appointments", form);
      navigate("/appointments");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save appointment.");
    }
  };

  return (
    <section className="mx-auto max-w-2xl card">
      <h1 className="mb-1 text-2xl font-bold">Create Appointment</h1>
      <p className="mb-6 text-sm text-textSecondary">
        Conflict detection is applied for staff, date, and time.
      </p>
      {error && (
        <p className="mb-4 rounded-lg bg-danger/10 p-3 text-danger">{error}</p>
      )}
      <form className="grid gap-4" onSubmit={submit}>
        <label>
          <span className="label">Visitor name</span>
          <input
            className="input"
            value={form.visitorName}
            onChange={(e) => setForm({ ...form, visitorName: e.target.value })}
            required
          />
        </label>
        <label>
          <span className="label">Visitor phone</span>
          <input
            className="input"
            value={form.visitorPhone}
            onChange={(e) => setForm({ ...form, visitorPhone: e.target.value })}
            required
          />
        </label>
        <label>
          <span className="label">Staff assigned</span>
          <input
            className="input"
            value={form.staffAssigned}
            onChange={(e) =>
              setForm({ ...form, staffAssigned: e.target.value })
            }
            required
          />
        </label>
        <div className="grid gap-4 md:grid-cols-2">
          <label>
            <span className="label">Date</span>
            <input
              className="input"
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              required
            />
          </label>
          <label>
            <span className="label">Time</span>
            <input
              className="input"
              type="time"
              value={form.time}
              onChange={(e) => setForm({ ...form, time: e.target.value })}
              required
            />
          </label>
        </div>
        <label>
          <span className="label">Purpose</span>
          <input
            className="input"
            value={form.purpose}
            onChange={(e) => setForm({ ...form, purpose: e.target.value })}
            required
          />
        </label>
        <label>
          <span className="label">Notes</span>
          <textarea
            className="input min-h-24"
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
          />
        </label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <button className="btn-primary" type="submit">
            Save Appointment
          </button>
          <button
            className="btn-secondary"
            type="button"
            onClick={() => navigate("/appointments")}
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}
