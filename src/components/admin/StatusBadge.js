const styles = {
  // green
  Confirmed: "bg-success/10 text-success",
  "Checked in": "bg-success/10 text-success",
  Active: "bg-success/10 text-success",
  Completed: "bg-success/10 text-success",
  // blue
  Scheduled: "bg-info/10 text-info",
  Departed: "bg-info/10 text-info",
  // yellow
  Pending: "bg-warning/15 text-warning",
  Maintenance: "bg-warning/15 text-warning",
  "On leave": "bg-warning/15 text-warning",
  // red
  Cancelled: "bg-danger/10 text-danger",
  Inactive: "bg-danger/10 text-danger",
};

export default function StatusBadge({ status }) {
  return (
    <span className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold ${styles[status] ?? "bg-surface text-text-secondary"}`}>
      {status}
    </span>
  );
}