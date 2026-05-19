import React from "react";
import { ShieldCheck, UserCog } from "lucide-react";
import { useAuth } from "../hooks/useAuth";

export default function Settings() {
  const { user } = useAuth();

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-sm text-textSecondary">
          Account and system configuration overview.
        </p>
      </div>
      <section className="grid gap-5 lg:grid-cols-2">
        <article className="card">
          <UserCog className="mb-4 text-primary" size={32} />
          <h2 className="text-lg font-semibold">Current User</h2>
          <dl className="mt-4 space-y-3">
            <div>
              <dt className="text-sm text-textSecondary">Name</dt>
              <dd className="font-semibold">{user?.name}</dd>
            </div>
            <div>
              <dt className="text-sm text-textSecondary">Email</dt>
              <dd className="font-semibold">{user?.email}</dd>
            </div>
            <div>
              <dt className="text-sm text-textSecondary">Role</dt>
              <dd className="font-semibold">
                {user?.role?.replaceAll("_", " ")}
              </dd>
            </div>
          </dl>
        </article>
        <article className="card">
          <ShieldCheck className="mb-4 text-success" size={32} />
          <h2 className="text-lg font-semibold">Security</h2>
          <p className="mt-3 text-sm leading-6 text-textSecondary">
            Authentication uses JWT session tokens and bcrypt password hashing.
            API routes are protected by authorization middleware.
          </p>
        </article>
      </section>
    </div>
  );
}
