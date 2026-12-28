import { Banknote, CreditCard, QrCode } from "lucide-react";

export const paymentOptions = [
  {
    value: "khqr",
    label: "KHQR / Bakong",
    description: "Scan the QR code with your banking app",
    icon: QrCode,
  },
  {
    value: "card",
    label: "Credit or debit card",
    description: "Visa or Mastercard",
    icon: CreditCard,
  },
  {
    value: "cash",
    label: "Pay at the station",
    description: "Pay in cash before departure",
    icon: Banknote,
  },
];

export default function PaymentMethod({ value, onChange }) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {paymentOptions.map((o) => {
        const Icon = o.icon;
        const active = value === o.value;
        return (
          <label
            key={o.value}
            className={`flex cursor-pointer flex-col gap-2 rounded-xl border p-4 transition focus-within:ring-2 focus-within:ring-brand-primary/20 ${
              active
                ? "border-brand-primary bg-brand-primary/5"
                : "border-black/10 bg-white hover:border-brand-primary/40"
            }`}
          >
            <input
              type="radio"
              name="payment"
              value={o.value}
              checked={active}
              onChange={() => onChange(o.value)}
              className="sr-only"
            />
            <Icon
              size={22}
              className={active ? "text-brand-primary" : "text-text-secondary"}
            />
            <span className="text-sm font-bold text-brand-navy">{o.label}</span>
            <span className="text-xs leading-5 text-text-secondary">
              {o.description}
            </span>
          </label>
        );
      })}
    </div>
  );
}