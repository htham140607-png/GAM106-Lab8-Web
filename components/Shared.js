"use client";

import { useEffect, useState } from "react";

const labels = {
  Pending: "Chờ duyệt",
  Approved: "Đã duyệt",
  Rejected: "Từ chối",
  Cancelled: "Đã hủy",
};

export function StatusBadge({ status }) {
  return <span className={`badge badge-${status}`}>{labels[status] || status}</span>;
}

export function CopyButton({ value, label }) {
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(""), 2000);
    return () => clearTimeout(timer);
  }, [feedback]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setFeedback("Đã chép");
    } catch {
      setFeedback("Chưa sao chép được");
    }
  }

  return <button className="button secondary" type="button" onClick={copy}>{feedback || label}</button>;
}

export function LoadState({ data, children, empty, errorMessage }) {
  if (data.loading) return <p role="status">Đang tải…</p>;

  if (data.error) {
    return (
      <div className="fields">
        <p className="error" role="alert">{errorMessage || data.error.message}</p>
        <button className="button secondary" onClick={data.refresh}>Thử lại</button>
      </div>
    );
  }

  if (empty) return <p>{empty}</p>;
  return children;
}

export function DataTable({ label, columns, rows }) {
  return (
    <div className="table-scroll" tabIndex={0} role="region" aria-label={label}>
      <table>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.label} scope="col" className={column.number ? "number" : undefined}>
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              {columns.map((column) => (
                <td key={column.label} className={column.number ? "number" : undefined}>
                  {column.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
