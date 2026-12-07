"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { callApi, saveLogin } from "@/lib/api";

function AuthForm({ register }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState(null);
  const title = register ? "Tạo tài khoản" : "Đăng nhập";

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const body = {
      username: data.get("username"),
      password: data.get("password"),
    };

    setPending(true);
    setNotice(null);

    try {
      if (register) {
        const account = await callApi("/api/auth/register", "POST", body);
        setNotice({
          kind: "success",
          text: `Đã tạo tài khoản ${account.username} – mã tài khoản ${account.accountCode}. Hãy đăng nhập ở form bên cạnh.`,
        });
        form.reset();
      } else {
        const { token, username, role } = await callApi("/api/auth/login", "POST", body);
        saveLogin(token, username, role);
        router.replace(role === "Admin" ? "/quan-tri" : "/tai-khoan");
      }
    } catch (error) {
      setNotice({ kind: "error", text: error.message });
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="panel fields" onSubmit={submit} aria-label={title}>
      <h2>{title}</h2>
      <label>
        Tên đăng nhập
        <input
          name="username"
          required
          autoComplete="username"
          minLength={register ? 3 : undefined}
          maxLength={register ? 50 : undefined}
        />
      </label>
      <label>
        Mật khẩu
        <input
          name="password"
          type="password"
          required
          autoComplete={register ? "new-password" : "current-password"}
          minLength={register ? 6 : undefined}
          maxLength={register ? 100 : undefined}
        />
      </label>
      <button className="button" type="submit" disabled={pending}>
        {pending ? "Đang gửi…" : title}
      </button>
      {notice && <p className={notice.kind} role="status">{notice.text}</p>}
    </form>
  );
}

export default function LoginPage() {
  return (
    <main className="shell interior">
      <h1>Tài khoản Lĩnh Vân</h1>
      <p>Tài khoản này dùng chung cho web và game Unity.</p>
      <div className="two-column">
        <AuthForm />
        <AuthForm register />
      </div>
    </main>
  );
}
