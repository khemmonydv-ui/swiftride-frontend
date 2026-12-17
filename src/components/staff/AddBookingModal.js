    "use client";

    import { useState } from "react";
    import { X } from "lucide-react";

    function formatTime(value) {
    const [h, m] = value.split(":").map(Number);
    const period = h >= 12 ? "PM" : "AM";
    const hour = h % 12 === 0 ? 12 : h % 12;
    return `${hour}:${String(m).padStart(2, "0")} ${period}`;
    }

    const inputClass =
    "w-full rounded-xl border border-border px-4 py-3 outline-none focus:border-brand-primary";

    export default function AddBookingModal({ onClose, onSubmit }) {
    const [form, setForm] = useState({
        passenger: "",
        from: "SFO",
        to: "LAX",
        time: "08:00",
        status: "Pending",
    });

    function change(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    function submit(e) {
        e.preventDefault();
        onSubmit({
        passenger: form.passenger,
        route: `${form.from.toUpperCase()} → ${form.to.toUpperCase()}`,
        time: formatTime(form.time),
        status: form.status,
        });
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
        <form
            onSubmit={submit}
            className="w-full max-w-md space-y-5 rounded-2xl bg-white p-6 shadow-xl"
        >
            <div className="flex items-center justify-between">
            <h2 className="font-heading text-xl font-bold">Add booking</h2>
            <button type="button" onClick={onClose}>
                <X className="h-5 w-5 text-text-secondary" />
            </button>
            </div>

            <div>
            <label className="mb-1 block text-sm font-medium">Passenger name</label>
            <input
                name="passenger"
                value={form.passenger}
                onChange={change}
                required
                placeholder="Olivia Martin"
                className={inputClass}
            />
            </div>

            <div className="grid grid-cols-2 gap-4">
            <div>
                <label className="mb-1 block text-sm font-medium">From</label>
                <input name="from" value={form.from} onChange={change} required className={inputClass} />
            </div>
            <div>
                <label className="mb-1 block text-sm font-medium">To</label>
                <input name="to" value={form.to} onChange={change} required className={inputClass} />
            </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
            <div>
                <label className="mb-1 block text-sm font-medium">Time</label>
                <input type="time" name="time" value={form.time} onChange={change} required className={inputClass} />
            </div>
            <div>
                <label className="mb-1 block text-sm font-medium">Status</label>
                <select name="status" value={form.status} onChange={change} className={inputClass}>
                <option>Pending</option>
                <option>Confirmed</option>
                <option>Checked in</option>
                </select>
            </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
            <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-border px-5 py-3 font-semibold"
            >
                Cancel
            </button>
            <button
                type="submit"
                className="rounded-xl bg-brand-primary px-5 py-3 font-semibold text-white hover:opacity-90"
            >
                Save booking
            </button>
            </div>
        </form>
        </div>
    );
    }