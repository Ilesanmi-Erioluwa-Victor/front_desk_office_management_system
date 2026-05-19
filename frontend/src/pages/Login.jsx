import React from "react";
import { Lock, Mail } from "lucide-react";
import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Login() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "admin@frontdesk.local",
    password: "password123",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) return <Navigate to="/dashboard" replace />;

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to sign in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-primary px-4">
      <section className="w-full max-w-md rounded-2xl bg-card p-6 shadow-xl md:p-8">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-primary">FrontDesk OS</h1>
          <p className="mt-2 text-textSecondary">
            Manage your front desk efficiently
          </p>
        </div>
        {error && (
          <div className="mb-4 rounded-lg bg-danger/10 px-4 py-3 text-sm text-danger">
            {error}
          </div>
        )}
        <form className="space-y-4" onSubmit={submit}>
          <label className="block">
            <span className="label">Email address</span>
            <span className="relative block">
              <Mail
                className="absolute left-3 top-2.5 text-textSecondary"
                size={18}
              />
              <input
                className="input pl-10"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </span>
          </label>
          <label className="block">
            <span className="label">Password</span>
            <span className="relative block">
              <Lock
                className="absolute left-3 top-2.5 text-textSecondary"
                size={18}
              />
              <input
                className="input pl-10"
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
              />
            </span>
          </label>
          <button className="btn-primary w-full" disabled={loading}>
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>
        <p className="mt-5 text-center text-sm text-textSecondary">
          Demo: admin@frontdesk.local / password123
        </p>
      </section>
    </main>
  );
}
