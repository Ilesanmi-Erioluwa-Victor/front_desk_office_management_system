import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/client";

export default function InquiryForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    customerName: "",
    customerPhone: "",
    subject: "",
    description: "",
    assignedTo: "",
    status: "OPEN",
  });
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    try {
      await api.post("/inquiries", form);
      navigate("/inquiries");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save inquiry.");
    }
  };

  return (
    <section className="mx-auto max-w-2xl card">
      <h1 className="mb-1 text-2xl font-bold">Log Inquiry</h1>
      <p className="mb-6 text-sm text-textSecondary">
        Record customer inquiries and complaints for follow-up.
      </p>
      {error && (
        <p className="mb-4 rounded-lg bg-danger/10 p-3 text-danger">{error}</p>
      )}
      <form className="grid gap-4" onSubmit={submit}>
        <label>
          <span className="label">Customer name</span>
          <input
            className="input"
            value={form.customerName}
            onChange={(e) => setForm({ ...form, customerName: e.target.value })}
            required
          />
        </label>
        <label>
          <span className="label">Customer phone</span>
          <input
            className="input"
            value={form.customerPhone}
            onChange={(e) =>
              setForm({ ...form, customerPhone: e.target.value })
            }
            required
          />
        </label>
        <label>
          <span className="label">Subject</span>
          <input
            className="input"
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            required
          />
        </label>
        <label>
          <span className="label">Assigned to</span>
          <input
            className="input"
            value={form.assignedTo}
            onChange={(e) => setForm({ ...form, assignedTo: e.target.value })}
            required
          />
        </label>
        <label>
          <span className="label">Description</span>
          <textarea
            className="input min-h-28"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            required
          />
        </label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <button className="btn-primary" type="submit">
            Save Inquiry
          </button>
          <button
            className="btn-secondary"
            type="button"
            onClick={() => navigate("/inquiries")}
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}
