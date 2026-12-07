"use client";

import Link from "next/link";
import { useState } from "react";
import { callApi } from "@/lib/api";
import { useApiData, useSessionError } from "@/lib/use-api-data";
import { vietnamTime, xu } from "@/lib/format";
import { CopyButton, DataTable, LoadState } from "@/components/Shared";

const path = "/api/characters";
const profile = () => callApi("/api/accounts/me");
const loadCharacters = () => callApi(path);
const loadClasses = () => callApi("/api/classes");

function PasswordForm() {
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState(null);
  const expire = useSessionError();

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const currentPassword = values.get("currentPassword");
    const newPassword = values.get("newPassword");

    if (values.get("confirmation") !== newPassword) {
      setNotice({ style: "error", text: "Mật khẩu nhập lại không khớp." });
      return;
    }

    setPending(true);
    setNotice(null);
    try {
      await callApi("/api/accounts/me/password", "PUT", { currentPassword, newPassword });
      form.reset();
      setNotice({ style: "success", text: "Đã đổi mật khẩu" });
    } catch (error) {
      if (!expire(error)) setNotice({ style: "error", text: error.message });
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="panel fields" aria-label="Đổi mật khẩu" onSubmit={submit}>
      <h2>Đổi mật khẩu</h2>
      <label>Mật khẩu hiện tại
        <input name="currentPassword" type="password" autoComplete="current-password" required />
      </label>
      <label>Mật khẩu mới
        <input name="newPassword" type="password" autoComplete="new-password" required minLength={6} maxLength={100} />
      </label>
      <label>Nhập lại mật khẩu mới
        <input name="confirmation" type="password" autoComplete="new-password" required />
      </label>
      <button className="button" disabled={pending}>{pending ? "Đang lưu…" : "Đổi mật khẩu"}</button>
      {notice && <p className={notice.style} role="status">{notice.text}</p>}
    </form>
  );
}

function CharacterManager() {
  const classes = useApiData(loadClasses, true);
  const characters = useApiData(loadCharacters, true);
  const expire = useSessionError();
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");

  async function create(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    setMessage("");
    setPending(true);

    try {
      const character = await callApi(path, "POST", {
        name: values.get("name"),
        classId: Number(values.get("classId")),
      });
      characters.setValue((items) => [...items, character]);
      form.reset();
    } catch (error) {
      if (!expire(error)) setMessage(error.message);
    } finally {
      setPending(false);
    }
  }

  async function remove(character) {
    if (!window.confirm(`Xóa nhân vật ${character.name}? Không khôi phục được.`)) return;
    setPending(true);
    setMessage("");

    try {
      await callApi(`${path}/${character.id}`, "DELETE");
      characters.setValue((items) => items.filter((item) => item.id !== character.id));
    } catch (error) {
      if (!expire(error)) setMessage(error.message);
    } finally {
      setPending(false);
    }
  }

  const columns = [
    { label: "Tên", render: (x) => x.name },
    { label: "Lớp", render: (x) => x.className },
    { label: "Cấp", render: (x) => x.level, number: true },
    { label: "HP", render: (x) => x.hp, number: true },
    { label: "Công", render: (x) => x.attack, number: true },
    { label: "Thủ", render: (x) => x.defense, number: true },
    {
      label: "Thao tác",
      render: (x) => (
        <button className="button danger" disabled={pending}
          aria-label={`Xóa ${x.name}`} onClick={() => remove(x)}>Xóa</button>
      ),
    },
  ];

  return (
    <section className="panel fields">
      <h2>Nhân vật của bạn</h2>
      <LoadState data={classes}>
        <form className="character-form" aria-label="Tạo nhân vật" onSubmit={create}>
          <label>Tên nhân vật
            <input name="name" required minLength={2} maxLength={50} />
          </label>
          <label>Lớp
            <select name="classId" required>
              {(classes.value || []).map((entry) => (
                <option key={entry.id} value={entry.id}>{entry.name}</option>
              ))}
            </select>
          </label>
          <button className="button" disabled={pending || !characters.value || !classes.value?.length}>
            Tạo nhân vật
          </button>
        </form>
      </LoadState>
      {message && <p className="error" role="alert">{message}</p>}
      <LoadState data={characters} empty={characters.value?.length === 0 && "Chưa có nhân vật nào."}>
        <DataTable label="Danh sách nhân vật" columns={columns} rows={characters.value || []} />
      </LoadState>
    </section>
  );
}

export default function AccountPage() {
  const data = useApiData(profile, true);
  const account = data.value;

  return (
    <main className="shell interior">
      <h1>Tài khoản</h1>
      <div className="two-column">
        <section className="panel fields">
          <h2>Thông tin tài khoản</h2>
          <LoadState data={data}>
            {account && (
              <>
                <dl className="stats">
                  <div><dt>Tên đăng nhập</dt><dd>{account.username}</dd></div>
                  <div><dt>Vai trò</dt><dd>{account.role}</dd></div>
                  <div><dt>Số dư</dt><dd>{xu(account.balance)}</dd></div>
                  <div><dt>Ngày tạo</dt><dd>{vietnamTime(account.createdAt)}</dd></div>
                </dl>
                <div className="actions">
                  <code className="account-code">{account.accountCode}</code>
                  <CopyButton value={account.accountCode} label="Sao chép" />
                </div>
                <div><Link className="button" href="/nap-tien">Nạp thêm</Link></div>
              </>
            )}
          </LoadState>
        </section>
        <PasswordForm />
      </div>
      <CharacterManager />
    </main>
  );
}
