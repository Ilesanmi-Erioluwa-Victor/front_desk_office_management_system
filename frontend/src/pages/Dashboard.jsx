import React from "react";
import {
  CalendarCheck,
  CalendarClock,
  Download,
  HelpCircle,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { api } from "../api/client";
import { StatusBadge } from "../components/ui/StatusBadge";
import { formatDate } from "../utils/format";

const cardMeta = [
  ["totalVisitorsToday", "Total visitors today", Users, "text-primary"],
  [
    "pendingAppointments",
    "Pending appointments",
    CalendarClock,
    "text-warning",
  ],
  ["openInquiries", "Open inquiries", HelpCircle, "text-danger"],
  [
    "completedAppointments",
    "Completed appointments",
    CalendarCheck,
    "text-success",
  ],
];
const colors = ["#1E3A5F", "#2E86AB", "#28A745", "#FFC107", "#DC3545"];

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get("/dashboard/summary").then((res) => setData(res.data));
  }, []);

  if (!data) return <div className="card">Loading dashboard...</div>;

  const downloadCsv = async () => {
    const response = await api.get("/dashboard/export/visitors", {
      responseType: "blob",
    });
    const url = URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = url;
    link.download = "front-desk-visitors.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-sm text-textSecondary">
            Operational overview and recent front desk activities.
          </p>
        </div>
        <button
          className="btn-secondary inline-flex items-center justify-center gap-2"
          onClick={downloadCsv}
        >
          <Download size={18} /> Export CSV
        </button>
      </div>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {cardMeta.map(([key, label, Icon, color]) => (
          <article className="card" key={key}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-textSecondary">{label}</p>
                <strong className="mt-2 block text-3xl">
                  {data.cards[key]}
                </strong>
              </div>
              <Icon className={color} size={32} />
            </div>
          </article>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <div className="card">
          <h2 className="mb-4 text-lg font-semibold">Visitor Status</h2>
          <div className="h-72">
            <ResponsiveContainer>
              <BarChart data={data.charts.visitorTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="value" fill="#2E86AB" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card">
          <h2 className="mb-4 text-lg font-semibold">Inquiry Status</h2>
          <div className="h-72">
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={data.charts.inquiryStatus}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={100}
                  label
                >
                  {data.charts.inquiryStatus.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={colors[index % colors.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      <section className="card">
        <h2 className="mb-4 text-lg font-semibold">Recent Activities</h2>
        <div className="space-y-3">
          {data.recentActivities.map((item, index) => (
            <div
              className="flex flex-col justify-between gap-2 rounded-xl border border-borderColor p-3 md:flex-row md:items-center"
              key={`${item.type}-${index}`}
            >
              <div>
                <p className="font-semibold">{item.title}</p>
                <p className="text-sm text-textSecondary">
                  {item.type} • {formatDate(item.date)}
                </p>
              </div>
              <StatusBadge value={item.status} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
