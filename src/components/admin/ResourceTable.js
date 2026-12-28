"use client";

import Link from "next/link";
import { useState } from "react";
import StatusBadge from "./StatusBadge";
import { SearchIcon, EyeIcon, EditIcon, TrashIcon, CloseIcon } from "./Icons";

// columns: [{ key: "name", label: "Name", type: "bold" | "status" | undefined }]
// rows: array of plain objects, each one needs an "id"
// actions: any of "view", "edit", "delete"
// basePath: used for the edit link, e.g. "/admin/buses" -> /admin/buses/1/edit
export default function ResourceTable({
  columns,
  rows: initialRows,
  searchPlaceholder = "Search...",
  actions = [],
  basePath = "",
}) {
  const [rows, setRows] = useState(initialRows);
  const [query, setQuery] = useState("");
  const [dialog, setDialog] = useState(null); // { type: "view" | "delete", row }

  const search = query.trim().toLowerCase();
  const filtered = rows.filter((row) =>
    Object.values(row).some((value) => String(value).toLowerCase().includes(search))
  );

  // Sample only: this removes the row from the screen, not from a database.
  // When the backend is ready, call the delete API here first.
  function confirmDelete() {
    setRows((current) => current.filter((row) => row.id !== dialog.row.id));
    setDialog(null);
  }

  const iconButton =
    "flex size-8 items-center justify-center rounded-[var(--radius-button)] text-text-secondary transition-colors";

  return (
    <section className="overflow-hidden rounded-[var(--radius-card)] border border-border bg-background shadow-sm">
      <div className="border-b border-border p-5">
        <div className="relative max-w-sm">
          <SearchIcon className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-text-secondary" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            className="w-full rounded-[var(--radius-button)] border border-border bg-surface py-2.5 pl-10 pr-4 text-sm text-text-primary outline-none placeholder:text-text-secondary focus:border-brand-primary"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-surface/60 text-xs uppercase text-text-secondary">
            <tr>
              {columns.map((column) => (
                <th key={column.key} className="whitespace-nowrap px-5 py-3 font-bold">{column.label}</th>
              ))}
              {actions.length > 0 && <th className="px-5 py-3 text-right font-bold">Actions</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {filtered.map((row) => (
              <tr key={row.id} className="hover:bg-surface/50">
                {columns.map((column) => (
                  <td key={column.key} className={`whitespace-nowrap px-5 py-4 ${column.type === "bold" ? "font-bold text-brand-navy" : "text-text-secondary"}`}>
                    {column.type === "status" ? <StatusBadge status={row[column.key]} /> : row[column.key]}
                  </td>
                ))}
                {actions.length > 0 && (
                  <td className="px-5 py-3">
                    <div className="flex justify-end gap-1">
                      {actions.includes("view") && (
                        <button type="button" aria-label="View" title="View" onClick={() => setDialog({ type: "view", row })} className={`${iconButton} hover:bg-surface hover:text-brand-primary`}>
                          <EyeIcon className="size-4" />
                        </button>
                      )}
                      {actions.includes("edit") && (
                        <Link href={`${basePath}/${row.id}/edit`} aria-label="Edit" title="Edit" className={`${iconButton} hover:bg-surface hover:text-brand-primary`}>
                          <EditIcon className="size-4" />
                        </Link>
                      )}
                      {actions.includes("delete") && (
                        <button type="button" aria-label="Delete" title="Delete" onClick={() => setDialog({ type: "delete", row })} className={`${iconButton} hover:bg-danger/10 hover:text-danger`}>
                          <TrashIcon className="size-4" />
                        </button>
                      )}
                    </div>
                  </td>
                )}
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={columns.length + (actions.length > 0 ? 1 : 0)} className="px-5 py-10 text-center text-text-secondary">
                  No results found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {dialog && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-brand-navy/50 p-4"
          onClick={() => setDialog(null)}
        >
          <div className="w-full max-w-md rounded-[var(--radius-card)] bg-background p-6 shadow-xl" onClick={(event) => event.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <h2 className="text-lg font-bold">{dialog.type === "view" ? "Details" : "Delete this item?"}</h2>
              <button type="button" aria-label="Close" onClick={() => setDialog(null)} className="text-text-secondary hover:text-brand-navy">
                <CloseIcon className="size-5" />
              </button>
            </div>

            {dialog.type === "view" ? (
              <dl className="mt-4 divide-y divide-border/60 text-sm">
                {columns.map((column) => (
                  <div key={column.key} className="flex items-center justify-between gap-4 py-3">
                    <dt className="text-text-secondary">{column.label}</dt>
                    <dd className="font-semibold text-brand-navy">
                      {column.type === "status" ? <StatusBadge status={dialog.row[column.key]} /> : dialog.row[column.key]}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : (
              <>
                <p className="mt-3 text-sm text-text-secondary">
                  <span className="font-bold text-brand-navy">{dialog.row[columns[0].key]}</span> will be removed. This cannot be undone.
                </p>
                <div className="mt-6 flex justify-end gap-3">
                  <button type="button" onClick={() => setDialog(null)} className="rounded-[var(--radius-button)] border border-border px-4 py-2.5 text-sm font-bold text-brand-navy hover:bg-surface">
                    Cancel
                  </button>
                  <button type="button" onClick={confirmDelete} className="rounded-[var(--radius-button)] bg-danger px-4 py-2.5 text-sm font-bold text-background hover:opacity-90">
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}