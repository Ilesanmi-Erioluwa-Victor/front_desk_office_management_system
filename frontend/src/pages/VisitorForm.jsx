import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/client";

export default function VisitorForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    purpose: "",
    hostName: "",
    status: "CHECKED_IN",
  });
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    try {
      await api.post("/visitors", form);
      navigate("/visitors");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save visitor.");
    }
  };

  return (
    <section className="mx-auto max-w-2xl card">
      <h1 className="mb-1 text-2xl font-bold">Register Visitor</h1>
      <p className="mb-6 text-sm text-textSecondary">
        Create a digital visitor record and generate a badge number.
      </p>
      {error && (
        <p className="mb-4 rounded-lg bg-danger/10 p-3 text-danger">{error}</p>
      )}
      <form className="grid gap-4" onSubmit={submit}>
        {[
          ["fullName", "Full name"],
          ["phone", "Phone"],
          ["email", "Email"],
          ["purpose", "Purpose of visit"],
          ["hostName", "Host/person to see"],
        ].map(([key, label]) => (
          <label key={key}>
            <span className="label">{label}</span>
            <input
              className="input"
              value={form[key]}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              required={key !== "email"}
            />
          </label>
        ))}
        <div className="flex flex-col gap-2 sm:flex-row">
          <button className="btn-primary" type="submit">
            Save Visitor
          </button>
          <button
            className="btn-secondary"
            type="button"
            onClick={() => navigate("/visitors")}
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}
