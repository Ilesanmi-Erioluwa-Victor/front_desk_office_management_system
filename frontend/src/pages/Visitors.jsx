import React from "react";
import { Eye, LogOut, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api/client";
import { ResponsiveList } from "../components/ui/ResponsiveList";
import { formatDate } from "../utils/format";

export default function Visitors() {
  const [rows, setRows] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const load = () =>
    api
      .get("/visitors", { params: { search, limit: 50 } })
      .then((res) => setRows(res.data.items));
  useEffect(() => {
    load();
  }, []);

  const checkout = async (id) => {
    await api.patch(`/visitors/${id}/checkout`);
    load();
  };
  const archive = async (id) => {
    await api.delete(`/visitors/${id}`);
    load();
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold">Visitors</h1>
          <p className="text-sm text-textSecondary">
            Register, track, and check out office visitors.
          </p>
        </div>
        <Link
          className="btn-primary inline-flex items-center justify-center gap-2"
          to="/visitors/new"
        >
          <Plus size={18} /> New Visitor
        </Link>
      </div>
      <div className="card p-4">
        <div className="flex gap-2">
          <input
            className="input"
            placeholder="Search visitors, phone, host, or badge"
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
          { key: "fullName", label: "Full Name" },
          { key: "phone", label: "Phone" },
          { key: "hostName", label: "Host" },
          { key: "badgeNumber", label: "Badge" },
          { key: "status", label: "Status", type: "status" },
          {
            key: "createdAt",
            label: "Date",
            render: (row) => formatDate(row.createdAt),
          },
        ]}
        actions={(row) => (
          <div className="flex flex-wrap gap-2">
            <button
              className="btn-secondary px-3 py-2"
              onClick={() => navigate(`/visitors/${row.id}`)}
            >
              <Eye size={16} />
            </button>
            {row.status !== "CHECKED_OUT" && (
              <button
                className="btn-secondary px-3 py-2"
                onClick={() => checkout(row.id)}
              >
                <LogOut size={16} />
              </button>
            )}
            <button
              className="btn-danger px-3 py-2"
              onClick={() => archive(row.id)}
            >
              <Trash2 size={16} />
            </button>
          </div>
        )}
      />
    </div>
  );
}
