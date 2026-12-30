const styles = {
  upcoming: "bg-info/10 text-info",
  completed: "bg-success/10 text-success",
  cancelled: "bg-danger/10 text-danger",
};

const labels = {
  upcoming: "Upcoming",
  completed: "Completed",
  cancelled: "Cancelled",
};

export default function BookingStatusBadge({ status }) {
  return (
    <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}>
      {labels[status]}
    </span>
  );
}