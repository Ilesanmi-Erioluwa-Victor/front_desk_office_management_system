import React from "react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../api/client";
import { StatusBadge } from "../components/ui/StatusBadge";
import { formatDate } from "../utils/format";

export default function VisitorDetail() {
  const { id } = useParams();
  const [visitor, setVisitor] = useState(null);
  useEffect(() => {
    api.get(`/visitors/${id}`).then((res) => setVisitor(res.data));
  }, [id]);
  if (!visitor) return <div className="card">Loading visitor...</div>;
  return (
    <section className="mx-auto max-w-3xl card">
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-start">
        <div>
          <h1 className="text-2xl font-bold">{visitor.fullName}</h1>
          <p className="text-textSecondary">{visitor.badgeNumber}</p>
        </div>
        <StatusBadge value={visitor.status} />
      </div>
      <dl className="mt-6 grid gap-4 md:grid-cols-2">
        {[
          ["Phone", visitor.phone],
          ["Email", visitor.email || "Not provided"],
          ["Purpose", visitor.purpose],
          ["Host", visitor.hostName],
          ["Check in", formatDate(visitor.checkIn)],
          ["Check out", formatDate(visitor.checkOut)],
        ].map(([label, value]) => (
          <div className="rounded-xl border border-borderColor p-4" key={label}>
            <dt className="text-sm text-textSecondary">{label}</dt>
            <dd className="mt-1 font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
