import React from "react";
import { CheckCircle, Plus, XCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/client";
import { ResponsiveList } from "../components/ui/ResponsiveList";
import { formatDate } from "../utils/format";

export default function Appointments() {
  const [rows, setRows] = useState([]);
  const [search, setSearch] = useState("");
  const load = () =>
    api
      .get("/appointments", { params: { search, limit: 50 } })
      .then((res) => setRows(res.data.items));
  useEffect(() => {
    load();
  }, []);

  const status = async (id, value) => {
    await api.patch(`/appointments/${id}/status`, { status: value });
    load();
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold">Appointments</h1>
          <p className="text-sm text-textSecondary">
            Schedule, monitor, complete, or cancel appointments.
          </p>
        </div>
        <Link
          className="btn-primary inline-flex items-center justify-center gap-2"
          to="/appointments/new"
        >
          <Plus size={18} /> New Appointment
        </Link>
      </div>
      <div className="card p-4">
        <div className="flex gap-2">
          <input
            className="input"
            placeholder="Search visitor, phone, or staff"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="btn-secondary" onClick={load}>
            Search
          </button>
        </div>
      </div>
      <ResponsiveList
        rows={rows}
        columns={[
          { key: "visitorName", label: "Visitor" },
          { key: "visitorPhone", label: "Phone" },
          { key: "staffAssigned", label: "Staff" },
          { key: "date", label: "Date", render: (row) => formatDate(row.date) },
          { key: "time", label: "Time" },
          { key: "status", label: "Status", type: "status" },
        ]}
        actions={(row) => (
          <div className="flex flex-wrap gap-2">
            <button
              className="btn-secondary px-3 py-2"
              onClick={() => status(row.id, "COMPLETED")}
            >
              <CheckCircle size={16} />
            </button>
            <button
              className="btn-danger px-3 py-2"
              onClick={() => status(row.id, "CANCELLED")}
            >
              <XCircle size={16} />
            </button>
          </div>
        )}
      />
    </div>
  );
}
