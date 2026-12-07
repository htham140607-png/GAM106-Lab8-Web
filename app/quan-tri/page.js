"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { DataTable, LoadState, StatusBadge } from "@/components/Shared";
import { callApi } from "@/lib/api";
import { money, vietnamTime, xu } from "@/lib/format";
import { useApiData, useSessionError } from "@/lib/use-api-data";

const base = "/api/admin";
const tabs = [
  { id: "topups", label: "Đơn nạp" },
  { id: "accounts", label: "Tài khoản" },
  { id: "characters", label: "Nhân vật" },
];
const filters = [
  ["Pending", "Chờ duyệt"],
  ["Approved", "Đã duyệt"],
  ["Rejected", "Từ chối"],
  ["Cancelled", "Đã hủy"],
  ["", "Tất cả"],
];

const accountColumns = [
  { label: "ID", render: (x) => x.id },
  { label: "Tên đăng nhập", render: (x) => x.username },
  { label: "Vai trò", render: (x) => x.role },
  { label: "Mã TK", render: (x) => x.accountCode },
  { label: "Số dư", render: (x) => xu(x.balance), number: true },
  { label: "Số nhân vật", render: (x) => x.characterCount, number: true },
  { label: "Ngày tạo", render: (x) => vietnamTime(x.createdAt) },
];

export default function AdminPage() {
  const [tab, setTab] = useState("topups");
  const [status, setStatus] = useState("Pending");
  const [pending, setPending] = useState(null);
  const expire = useSessionError();
  const load = useCallback(() => {
    const query = tab === "topups" && status ? `?status=${status}` : "";
    return callApi(`${base}/${tab}${query}`);
  }, [tab, status]);
  const data = useApiData(load, true);

  async function processOrder(order, action, note) {
    setPending(order.id);
    try {
      await callApi(`${base}/topups/${order.id}/${action}`, "PUT", note ? { note } : undefined);
      data.refresh();
    } catch (error) {
      if (error.status === 403) {
        data.refresh();
      } else if (!expire(error)) {
        window.alert(error.message);
        if (error.status === 409) data.refresh();
      }
    } finally {
      setPending(null);
    }
  }

  function approve(order) {
    const description = `DEMO — Xác nhận đã nhận ${money(order.amount)} với nội dung ${order.transferContent}? ` +
      `Tài khoản ${order.username} sẽ được cộng ${xu(order.xuReceived)}.`;
    if (window.confirm(description)) void processOrder(order, "approve");
  }

  function reject(order) {
    const note = window.prompt("Nhập lý do từ chối đơn nạp:")?.trim();
    if (!note) return;
    if (note.length < 3 || note.length > 255) {
      window.alert("Lý do phải có từ 3 đến 255 ký tự.");
      return;
    }
    void processOrder(order, "reject", note);
  }

  async function remove(character) {
    if (!window.confirm(`Xóa nhân vật ${character.name} của ${character.ownerUsername}? Không khôi phục được.`)) return;
    setPending(character.id);

    try {
      await callApi(`${base}/characters/${character.id}`, "DELETE");
      data.setValue((rows) => rows.filter((row) => row.id !== character.id));
    } catch (error) {
      if (error.status === 403) {
        data.refresh();
      } else if (!expire(error)) {
        window.alert(error.message);
        if (error.status === 404) data.refresh();
      }
    } finally {
      setPending(null);
    }
  }

  const topupColumns = [
    { label: "Mã đơn", render: (x) => x.id },
    { label: "Tài khoản", render: (x) => <>{x.username}<br /><code>{x.accountCode}</code></> },
    { label: "Gói", render: (x) => x.packageName },
    { label: "Số tiền", render: (x) => money(x.amount), number: true },
    { label: "Xu", render: (x) => xu(x.xuReceived), number: true },
    { label: "Nội dung CK", render: (x) => x.transferContent },
    { label: "Thời gian", render: (x) => vietnamTime(x.createdAt) },
    { label: "Trạng thái", render: (x) => <StatusBadge status={x.status} /> },
    {
      label: "Thao tác",
      render: (x) => x.status === "Pending" ? (
        <div className="actions">
          <button className="button" disabled={pending !== null} onClick={() => approve(x)}>Duyệt</button>
          <button className="button danger" disabled={pending !== null} onClick={() => reject(x)}>Từ chối</button>
        </div>
      ) : x.note || "—",
    },
  ];

  const characterColumns = [
    { label: "ID", render: (x) => x.id },
    { label: "Tên", render: (x) => x.name },
    { label: "Lớp", render: (x) => x.className },
    { label: "Cấp", render: (x) => x.level, number: true },
    { label: "HP", render: (x) => x.hp, number: true },
    { label: "Chủ sở hữu", render: (x) => x.ownerUsername },
    {
      label: "Thao tác",
      render: (x) => (
        <button className="button danger" disabled={pending !== null}
          aria-label={`Xóa ${x.name}`} onClick={() => remove(x)}>Xóa</button>
      ),
    },
  ];

  if (data.error?.status === 403) {
    return (
      <main className="shell interior">
        <section className="panel fields">
          <h1>Trang này chỉ dành cho quản trị viên</h1>
          <Link className="button secondary" href="/">Về trang chủ</Link>
        </section>
      </main>
    );
  }

  const columns = tab === "accounts" ? accountColumns : tab === "characters" ? characterColumns : topupColumns;

  return (
    <main className="shell interior">
      <h1>Quản trị</h1>
      <div className="actions" aria-label="Khu vực quản trị">
        {tabs.map((item) => (
          <button key={item.id} className={tab === item.id ? "button" : "button secondary"}
            aria-pressed={tab === item.id} disabled={pending !== null} onClick={() => setTab(item.id)}>
            {item.label}
          </button>
        ))}
      </div>
      <section className="panel fields">
        {tab === "topups" && (
          <label className="admin-filter">Trạng thái đơn
            <select value={status} onChange={(event) => setStatus(event.target.value)} disabled={pending !== null}>
              {filters.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
        )}
        <LoadState data={data} empty={data.value?.length === 0 && "Không có dữ liệu."}>
          <DataTable label="Danh sách quản trị" columns={columns} rows={data.value || []} />
        </LoadState>
      </section>
    </main>
  );
}
