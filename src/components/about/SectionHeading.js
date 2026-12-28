export default function SectionHeading({ eyebrow, title, text, center = false }) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <p className="text-sm font-semibold uppercase tracking-wide text-brand-primary">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-bold">{title}</h2>
      {text && <p className="mt-3 text-text-secondary">{text}</p>}
    </div>
  );
}