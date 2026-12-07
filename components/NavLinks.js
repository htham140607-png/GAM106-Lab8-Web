"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getRole, getToken, logout } from "@/lib/api";

export default function NavLinks() {
  const pathname = usePathname();
  const router = useRouter();
  const [session, setSession] = useState({ authenticated: false, role: null });

  useEffect(() => {
    // Session belongs to the browser and the layout stays mounted across navigation.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSession({ authenticated: Boolean(getToken()), role: getRole() });
  }, [pathname]);

  function signOut() {
    logout();
    setSession({ authenticated: false, role: null });
    router.replace("/");
  }

  return (
    <nav aria-label="Điều hướng chính">
      <Link href="/#lop">Ba lớp</Link>
      <Link href="/nap-tien">Nạp tiền</Link>
      <Link href="/tai-khoan">Tài khoản</Link>
      {session.authenticated && session.role === "Admin" && <Link href="/quan-tri">Quản trị</Link>}
      {session.authenticated
        ? <button className="nav-button" onClick={signOut}>Đăng xuất</button>
        : <Link href="/dang-nhap">Đăng nhập</Link>}
    </nav>
  );
}
