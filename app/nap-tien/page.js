"use client";

import { useState } from "react";
import { CopyButton, DataTable, LoadState, StatusBadge } from "@/components/Shared";
import { callApi } from "@/lib/api";
import { bankDemo } from "@/lib/bank-demo";
import { money, vietnamTime, xu } from "@/lib/format";
import { useApiData, useSessionError } from "@/lib/use-api-data";

const topups = "/api/topups";
const load = () => Promise.all([
  callApi("/api/accounts/me"),
  callApi("/api/topup-packages"),
  callApi(topups),
]);

const columns = [
  { label: "Mã đơn", render: (x) => x.id },
  { label: "Gói", render: (x) => x.packageName },
  { label: "Số tiền", render: (x) => money(x.amount), number: true },
  { label: "Xu", render: (x) => xu(x.xuReceived), number: true },
  { label: "Trạng thái", render: (x) => <StatusBadge status={x.status} /> },
  { label: "Thời gian tạo", render: (x) => vietnamTime(x.createdAt) },
  { label: "Ghi chú", render: (x) => x.note || "—" },
];

export default function TopupPage() {
  const data = useApiData(load, true);
  const [account, packages = [], orders = []] = data.value || [];
  const waiting = orders.find((order) => order.status === "Pending");
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const expire = useSessionError();

  async function change(path, method, body) {
    setPending(true);
    setMessage("");
    try {
      await callApi(path, method, body);
      const refreshed = await callApi(topups);
      data.setValue(([profile, catalog]) => [profile, catalog, refreshed]);
    } catch (error) {
      if (!expire(error)) {
        setMessage(error.message);
        if (error.status === 409) data.refresh();
      }
    } finally {
      setPending(false);
    }
  }

  function choose(item) {
    if (window.confirm(`Tạo đơn nạp ${item.name} – ${money(item.price)}?`)) {
      void change(topups, "POST", { packageId: item.id });
    }
  }

  function cancel() {
    if (window.confirm(`Hủy đơn nạp #${waiting.id}?`)) {
      void change(`${topups}/${waiting.id}/cancel`, "PUT");
    }
  }

  return (
    <main className="shell interior">
      <header className="account-heading">
        <div>
          <h1>Nạp tiền</h1>
          {account && <p>Số dư <strong>{xu(account.balance)}</strong> · Mã tài khoản <code>{account.accountCode}</code></p>}
        </div>
        <button className="button secondary" disabled={pending || data.loading} onClick={() => {
          setMessage("");
          data.refresh();
        }}>Làm mới</button>
      </header>

      <LoadState data={data}>
        <section className="fields">
          <h2>Chọn gói nạp</h2>
          {message && <p className="error" role="alert">{message}</p>}
          {waiting && <p>Bạn có một đơn Chờ duyệt. Hãy hủy đơn hoặc chờ admin xử lý để chọn gói khác.</p>}
          {packages.length === 0 && <p>Chưa có gói đang bán.</p>}
          <div className="package-grid">
            {packages.map((item) => (
              <article className="panel fields" key={item.id}>
                <h3>{item.name}</h3>
                <p>{money(item.price)}</p>
                <p>{xu(item.xu)} {item.bonusXu > 0 && <strong className="bonus">+ {xu(item.bonusXu)} thưởng</strong>}</p>
                <p>Tổng nhận <strong>{xu(item.totalXu)}</strong></p>
                <button className="button" disabled={Boolean(waiting) || pending} onClick={() => choose(item)}>
                  Chọn gói này
                </button>
              </article>
            ))}
          </div>
        </section>

        {waiting && (
          <section className="panel fields" aria-label="Hướng dẫn chuyển khoản demo">
            <h2>DEMO – không chuyển tiền thật</h2>
            <dl className="stats">
              <div><dt>Ngân hàng</dt><dd>{bankDemo.bank}</dd></div>
              <div><dt>Số tài khoản</dt><dd>{bankDemo.account}</dd></div>
              <div><dt>Chủ tài khoản</dt><dd>{bankDemo.holder}</dd></div>
              <div><dt>Số tiền</dt><dd>{money(waiting.amount)}</dd></div>
            </dl>
            <div className="fields">
              <strong>Nội dung chuyển khoản</strong>
              <div className="actions">
                <code className="account-code">{waiting.transferContent}</code>
                <CopyButton value={waiting.transferContent} label="Sao chép" />
              </div>
            </div>
            <p>Sau khi admin xác nhận, Xu sẽ được cộng vào tài khoản.</p>
            <button className="button danger" onClick={cancel} disabled={pending}>Hủy đơn</button>
          </section>
        )}

        <section className="panel fields">
          <h2>Lịch sử đơn</h2>
          {orders.length === 0
            ? <p>Chưa có đơn nạp nào.</p>
            : <DataTable label="Lịch sử đơn nạp" columns={columns} rows={orders} />}
        </section>
      </LoadState>
    </main>
  );
}
