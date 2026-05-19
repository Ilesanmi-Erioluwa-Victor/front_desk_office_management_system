import React from "react";
import { StatusBadge } from "./StatusBadge";

export const ResponsiveList = ({ columns, rows, actions }) => (
  <>
    <div className="hidden overflow-x-auto rounded-xl border border-borderColor bg-card md:block">
      <table className="w-full min-w-[760px] text-left text-sm">
        <thead className="bg-background text-textSecondary">
          <tr>
            {columns.map((column) => (
              <th key={column.key} className="px-4 py-3 font-semibold">
                {column.label}
              </th>
            ))}
            {actions && <th className="px-4 py-3 font-semibold">Actions</th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-borderColor">
          {rows.map((row) => (
            <tr key={row.id}>
              {columns.map((column) => (
                <td key={column.key} className="px-4 py-3">
                  {column.type === "status" ? (
                    <StatusBadge value={row[column.key]} />
                  ) : column.render ? (
                    column.render(row)
                  ) : (
                    row[column.key]
                  )}
                </td>
              ))}
              {actions && <td className="px-4 py-3">{actions(row)}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <div className="space-y-3 md:hidden">
      {rows.map((row) => (
        <article key={row.id} className="card p-4">
          <div className="mb-3 flex items-start justify-between gap-3">
            <div>
              <h3 className="font-semibold">{row[columns[0].key]}</h3>
              <p className="text-sm text-textSecondary">
                {row[columns[1]?.key]}
              </p>
            </div>
            {"status" in row && <StatusBadge value={row.status} />}
          </div>
          <dl className="space-y-2 text-sm">
            {columns.slice(2).map((column) => (
              <div key={column.key} className="flex justify-between gap-4">
                <dt className="text-textSecondary">{column.label}</dt>
                <dd className="text-right">
                  {column.type === "status" ? (
                    <StatusBadge value={row[column.key]} />
                  ) : column.render ? (
                    column.render(row)
                  ) : (
                    row[column.key]
                  )}
                </dd>
              </div>
            ))}
          </dl>
          {actions && (
            <div className="mt-4 flex flex-wrap gap-2">{actions(row)}</div>
          )}
        </article>
      ))}
    </div>
  </>
);
