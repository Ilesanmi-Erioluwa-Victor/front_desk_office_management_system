import React from "react";
import { Search } from "lucide-react";
import { useState } from "react";
import { api } from "../api/client";
import { StatusBadge } from "../components/ui/StatusBadge";
import { formatDate } from "../utils/format";

export default function Records() {
  const [search, setSearch] = useState("");
  const [data, setData] = useState({
    visitors: [],
    appointments: [],
    inquiries: [],
  });

  const load = async () => {
    const res = await api.get("/dashboard/records", { params: { search } });
    setData(res.data);
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Records Management</h1>
        <p className="text-sm text-textSecondary">
          Global search across visitor, appointment, and inquiry records.
        </p>
      </div>
      <div className="card p-4">
        <div className="flex gap-2">
          <input
            className="input"
            placeholder="Search records"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button
            className="btn-primary inline-flex items-center gap-2"
            onClick={load}
          >
            <Search size={18} /> Search
          </button>
        </div>
      </div>
      {[
        ["Visitors", data.visitors, "fullName"],
        ["Appointments", data.appointments, "visitorName"],
        ["Inquiries", data.inquiries, "subject"],
      ].map(([title, rows, field]) => (
        <section className="card" key={title}>
          <h2 className="mb-4 text-lg font-semibold">{title}</h2>
          <div className="grid gap-3">
            {rows.length === 0 && (
              <p className="text-sm text-textSecondary">No records found.</p>
            )}
            {rows.map((row) => (
              <article
                className="rounded-xl border border-borderColor p-4"
                key={row.id}
              >
                <div className="flex flex-col justify-between gap-2 md:flex-row md:items-center">
                  <div>
                    <p className="font-semibold">{row[field]}</p>
                    <p className="text-sm text-textSecondary">
                      {formatDate(row.createdAt)}
                    </p>
                  </div>
                  <StatusBadge value={row.status} />
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
