import React from "react";
import { CheckCircle, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/client";
import { ResponsiveList } from "../components/ui/ResponsiveList";
import { formatDate } from "../utils/format";

export default function Inquiries() {
  const [rows, setRows] = useState([]);
  const [search, setSearch] = useState("");
  const load = () =>
    api
      .get("/inquiries", { params: { search, limit: 50 } })
      .then((res) => setRows(res.data.items));
  useEffect(() => {
    load();
  }, []);

  const resolve = async (id) => {
    const response = prompt("Enter response/resolution note:");
    if (!response) return;
    await api.patch(`/inquiries/${id}/resolve`, { response });
    load();
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold">Inquiries</h1>
          <p className="text-sm text-textSecondary">
            Log complaints, assign staff, and track resolutions.
          </p>
        </div>
        <Link
          className="btn-primary inline-flex items-center justify-center gap-2"
          to="/inquiries/new"
        >
          <Plus size={18} /> New Inquiry
        </Link>
      </div>
      <div className="card p-4">
        <div className="flex gap-2">
          <input
            className="input"
            placeholder="Search customer, subject, or staff"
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
          { key: "customerName", label: "Customer" },
          { key: "customerPhone", label: "Phone" },
          { key: "subject", label: "Subject" },
          { key: "assignedTo", label: "Assigned To" },
          { key: "status", label: "Status", type: "status" },
          {
            key: "createdAt",
            label: "Date",
            render: (row) => formatDate(row.createdAt),
          },
        ]}
        actions={(row) =>
          row.status !== "RESOLVED" && (
            <button
              className="btn-secondary inline-flex items-center gap-2 px-3 py-2"
              onClick={() => resolve(row.id)}
            >
              <CheckCircle size={16} /> Resolve
            </button>
          )
        }
      />
    </div>
  );
}
