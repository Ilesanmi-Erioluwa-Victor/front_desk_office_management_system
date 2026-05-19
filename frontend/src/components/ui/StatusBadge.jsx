import React from "react";
import { statusLabel } from "../../utils/format";

const styles = {
  CHECKED_IN: "bg-success/10 text-success",
  CHECKED_OUT: "bg-textSecondary/10 text-textSecondary",
  PENDING: "bg-warning/20 text-textPrimary",
  SCHEDULED: "bg-accent/10 text-accent",
  COMPLETED: "bg-success/10 text-success",
  CANCELLED: "bg-danger/10 text-danger",
  NO_SHOW: "bg-warning/20 text-textPrimary",
  OPEN: "bg-danger/10 text-danger",
  IN_PROGRESS: "bg-warning/20 text-textPrimary",
  RESOLVED: "bg-success/10 text-success",
  ARCHIVED: "bg-textSecondary/10 text-textSecondary",
};

export const StatusBadge = ({ value }) => (
  <span
    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${styles[value] || styles.PENDING}`}
  >
    {statusLabel(value)}
  </span>
);
