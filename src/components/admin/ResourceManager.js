"use client";

import { useEffect, useState } from "react";
import Modal, { DetailGrid } from "./Modal";
import RowActions from "./RowActions";
import { PlusIcon } from "./Icons";

// ------------------------------------------------------------------
// ONE component that builds a whole admin page:
//   search box + table + [View] [Edit] [Delete] + Add/Edit form.
// Each page (Buses, Routes ...) only gives it a "config" (see AdminPages.js).
// So every page works and looks exactly the same.
// ------------------------------------------------------------------

const inputClass =
  "w-full rounded-[var(--radius-button)] border border-border bg-background px-4 py-2.5 text-sm text-text-primary outline-none placeholder:text-text-secondary focus:border-brand-primary";

// options can be ["A", "B"] or [{ value: 1, label: "A" }]. Make them all the same shape.
function optionList(field) {
  return field.options.map((option) => (typeof option === "string" ? { value: option, label: option } : option));
}

// The form boxes start empty (or with the field's defaultValue)
function emptyValues(fields, today) {
  const values = {};
  for (const field of fields) {
    values[field.name] = field.defaultValue === "today" ? today : (field.defaultValue ?? "");
  }
  return values;
}

// Edit: fill the boxes with the row's values (as text)
function valuesFromRow(fields, row) {
  const values = {};
  for (const field of fields) {
    if (!field.addOnly) values[field.name] = String(row[field.name] ?? "");
  }
  return values;
}

// Boxes always give text. Turn it back into a number when needed.
function convert(field, text) {
  if (field.type === "number") return Number(text);
  if (field.type === "select") {
    const option = optionList(field).find((item) => String(item.value) === text);
    return option ? option.value : text;
  }
  return text.trim();
}

export default function ResourceManager({ config }) {
  const { title, singular, description, searchPlaceholder, initialRows, columns, fields, details, searchText, unique = [], validate, build, formNote } = config;

  const [rows, setRows] = useState(initialRows); // the table data
  const [search, setSearch] = useState("");
  const [viewing, setViewing] = useState(null); // row shown in the big View window
  const [deleting, setDeleting] = useState(null); // row waiting for "Are you sure?"
  const [form, setForm] = useState(null); // the Add/Edit form: { id, values } (null = closed)
  const [error, setError] = useState("");
  const [notice, setNotice] = useState(""); // green message after save/delete

  // When you leave the page, close every window (Next.js remembers pages you left).
  // The table data is kept on purpose, so your changes stay while you click around.
  useEffect(() => {
    return () => {
      setSearch("");
      setViewing(null);
      setDeleting(null);
      setForm(null);
      setError("");
      setNotice("");
    };
  }, []);

  const Singular = singular.charAt(0).toUpperCase() + singular.slice(1);

  // Search: keep only the rows that contain the typed text
  const shownRows = rows.filter((row) => searchText(row).toLowerCase().includes(search.trim().toLowerCase()));

  function openAdd() {
    const today = new Date().toISOString().slice(0, 10); // 2026-12-28
    setForm({ id: null, values: emptyValues(fields, today) });
    setError("");
    setNotice("");
  }

  function openEdit(row) {
    setForm({ id: row.id, values: valuesFromRow(fields, row) });
    setError("");
    setNotice("");
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, values: { ...current.values, [name]: value } }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const editingId = form.id;

    // 1. Turn the text of every box into the right type
    const data = {};
    for (const field of fields) {
      if (field.addOnly && editingId) continue; // e.g. password is only asked when adding
      const text = form.values[field.name];

      if (field.minLength && text.length < field.minLength) {
        setError(`${field.label} must be at least ${field.minLength} characters.`);
        return;
      }
      data[field.name] = convert(field, text);
    }

    // 2. Same value twice? (e.g. two buses with the same number)
    for (const key of unique) {
      const field = fields.find((item) => item.name === key);
      const clash = rows.some((row) => row.id !== editingId && String(row[key]).toLowerCase() === String(data[key]).toLowerCase());
      if (clash) {
        setError(`${field.label} "${data[key]}" already exists.`);
        return;
      }
    }

    // 3. Rules of this page (e.g. arrival must be after departure)
    const problem = validate ? validate(data, rows, editingId) : "";
    if (problem) {
      setError(problem);
      return;
    }

    // 4. Save into the table (only in memory: refresh the page and it is reset)
    const finalData = build ? build(data) : data;
    for (const field of fields) {
      if (field.addOnly) delete finalData[field.name]; // never keep the password
    }

    if (editingId) {
      setRows((current) => current.map((row) => (row.id === editingId ? { ...row, ...finalData } : row)));
    } else {
      const nextId = Math.max(0, ...rows.map((row) => row.id)) + 1;
      const today = new Date().toISOString().slice(0, 10);
      setRows((current) => [{ ...finalData, id: nextId, createAt: today }, ...current]);
    }

    setForm(null);
    setNotice(`${Singular} ${editingId ? "updated" : "added"}.`);
  }

  function confirmDelete() {
    setRows((current) => current.filter((row) => row.id !== deleting.id));
    setDeleting(null);
    setNotice(`${Singular} deleted.`);
  }

  return (
    <div className="space-y-6">
      {/* page title + Add button */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold md:text-3xl">{title}</h1>
          <p className="mt-1 text-text-secondary">{description}</p>
        </div>

        <button
          type="button"
          onClick={openAdd}
          className="flex items-center gap-2 rounded-[var(--radius-button)] bg-brand-primary px-5 py-3 text-sm font-bold text-background hover:opacity-90"
        >
          <PlusIcon className="size-4" /> Add {singular}
        </button>
      </div>

      {notice && (
        <p role="status" className="rounded-[var(--radius-button)] bg-success/10 px-4 py-3 text-sm font-semibold text-success">
          {notice}
        </p>
      )}

      {/* table card */}
      <div className="overflow-hidden rounded-[var(--radius-card)] border border-border bg-background shadow-sm">
        <div className="p-5">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={searchPlaceholder}
            aria-label="Search"
            className="w-full max-w-sm rounded-[var(--radius-button)] border border-border bg-surface px-4 py-2.5 text-sm outline-none placeholder:text-text-secondary focus:border-brand-primary"
          />
        </div>

        <div className="overflow-x-auto border-t border-border">
          <table className="w-full text-left text-sm">
            <thead className="bg-surface/60 text-xs uppercase text-text-secondary">
              <tr>
                {columns.map((column) => (
                  <th key={column.label} className="px-5 py-3 font-bold">
                    {column.label}
                  </th>
                ))}
                <th className="px-5 py-3 text-right font-bold">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-border/60">
              {shownRows.map((row) => (
                <tr key={row.id} className="hover:bg-surface/50">
                  {columns.map((column) => (
                    <td key={column.label} className="px-5 py-4 text-text-secondary">
                      {column.render(row)}
                    </td>
                  ))}
                  <td className="px-5 py-4">
                    <RowActions onView={() => setViewing(row)} onEdit={() => openEdit(row)} onDelete={() => setDeleting(row)} />
                  </td>
                </tr>
              ))}

              {shownRows.length === 0 && (
                <tr>
                  <td colSpan={columns.length + 1} className="px-5 py-10 text-center text-text-secondary">
                    No {title.toLowerCase()} found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* BIG View window */}
      {viewing && (
        <Modal title={`${Singular} details`} size="lg" onClose={() => setViewing(null)}>
          <DetailGrid items={details(viewing)} />
        </Modal>
      )}

      {/* Add / Edit form window */}
      {form && (
        <Modal title={form.id ? `Edit ${singular}` : `Add ${singular}`} size="md" onClose={() => setForm(null)}>
          <form onSubmit={handleSubmit}>
            {error && (
              <p role="alert" className="mb-5 rounded-[var(--radius-button)] bg-danger/10 px-4 py-3 text-sm text-danger">
                {error}
              </p>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
              {fields
                .filter((field) => !(field.addOnly && form.id)) // password: only when adding
                .map((field) => (
                  <div key={field.name} className={field.wide ? "sm:col-span-2" : ""}>
                    <label htmlFor={field.name} className="mb-1.5 block text-sm font-semibold text-brand-navy">
                      {field.label}
                    </label>

                    {field.type === "select" ? (
                      <select id={field.name} name={field.name} required value={form.values[field.name]} onChange={handleChange} className={inputClass}>
                        <option value="">Select...</option>
                        {optionList(field).map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        id={field.name}
                        name={field.name}
                        type={field.type ?? "text"}
                        required
                        min={field.min}
                        max={field.max}
                        step={field.step}
                        minLength={field.minLength}
                        placeholder={field.placeholder}
                        value={form.values[field.name]}
                        onChange={handleChange}
                        className={inputClass}
                      />
                    )}

                    {field.hint && <p className="mt-1 text-xs text-text-secondary">{field.hint}</p>}
                  </div>
                ))}
            </div>

            {formNote && <p className="mt-5 text-xs text-text-secondary">{formNote}</p>}

            <div className="mt-8 flex justify-end gap-3">
              <button type="button" onClick={() => setForm(null)} className="rounded-[var(--radius-button)] border border-border px-5 py-2.5 text-sm font-bold text-brand-navy hover:bg-surface">
                Cancel
              </button>
              <button type="submit" className="rounded-[var(--radius-button)] bg-brand-primary px-5 py-2.5 text-sm font-bold text-background hover:opacity-90">
                Save
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* "Are you sure?" window */}
      {deleting && (
        <Modal title={`Delete ${singular}?`} size="sm" onClose={() => setDeleting(null)}>
          <p className="text-text-secondary">
            You are about to delete <strong className="text-brand-navy">{config.deleteLabel(deleting)}</strong>. This cannot be undone.
          </p>
          <div className="mt-8 flex justify-end gap-3">
            <button type="button" onClick={() => setDeleting(null)} className="rounded-[var(--radius-button)] border border-border px-5 py-2.5 text-sm font-bold text-brand-navy hover:bg-surface">
              Cancel
            </button>
            <button type="button" onClick={confirmDelete} className="rounded-[var(--radius-button)] bg-danger px-5 py-2.5 text-sm font-bold text-background hover:opacity-90">
              Delete
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}