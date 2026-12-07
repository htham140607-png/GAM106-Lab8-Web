import Link from "next/link";
import NavLinks from "@/components/NavLinks";
import { Barlow, Barlow_Condensed } from "next/font/google";
import "./globals.css";

const body = Barlow({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-barlow",
});

const display = Barlow_Condensed({
  subsets: ["latin", "vietnamese"],
  weight: ["600", "700"],
  variable: "--font-barlow-condensed",
});

export const metadata = {
  title: "Lĩnh Vân — Game nhập vai",
  description: "Khám phá biên giới Lĩnh Vân và tạo nhân vật Warrior, Mage hoặc Archer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi" className={`${body.variable} ${display.variable}`}>
      <body>
        <header className="site-header">
          <div className="shell navigation">
            <Link className="brand" href="/">Lĩnh Vân</Link>
            <NavLinks />
          </div>
        </header>
        {children}
        <footer className="site-footer shell">
          <Link className="brand" href="/">Lĩnh Vân</Link>
          <Link href="/dang-nhap">Đăng nhập</Link>
          <Link href="/tai-khoan">Tài khoản</Link>
          <Link href="/nguon-anh">Nguồn ảnh</Link>
        </footer>
      </body>
    </html>
  );
}
