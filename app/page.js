import Image from "next/image";
import Link from "next/link";
import ClassStats from "@/components/ClassStats";
import PackageTable from "@/components/PackageTable";

const classes = [
  {
    title: "Warrior",
    description: "Giữ tuyến trước bằng khiên thép và những đòn cận chiến.",
    image: "chien-binh.jpg",
    alt: "Hiệp sĩ mặc giáp thép tại buổi tái hiện trung cổ",
  },
  {
    title: "Mage",
    description: "Đọc dấu tích cổ và dùng phép thuật để mở đường.",
    image: "phap-su.jpg",
    alt: "Minh họa pháp sư Merlin của Louis Rhead",
  },
  {
    title: "Archer",
    description: "Giữ khoảng cách, chọn thời cơ và bắn từ vị trí thuận lợi.",
    image: "cung-thu.jpg",
    alt: "Cung thủ cầm cung dài tại buổi tái hiện trung cổ",
  },
];

function Picture({ file, alt, kind = "" }) {
  return (
    <div className={`picture ${kind}`}>
      <Image
        src={`/images/${file}`}
        alt={alt}
        fill
        sizes="(max-width: 959px) 100vw, 45vw"
      />
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <section className="hero">
        <Image
          src="/images/thanh-tri.jpg"
          alt="Thành Eilean Donan bên mặt hồ dưới mây giông"
          fill
          preload
          sizes="100vw"
        />
        <div className="shell hero-copy">
          <h1>Lĩnh Vân</h1>
          <h2>Game nhập vai</h2>
          <p>Chọn vai trò của bạn và tiến qua thành cổ, rừng sương và những con đèo ngoài biên giới.</p>
          <div className="actions">
            <Link className="button" href="/dang-nhap">Tạo tài khoản</Link>
            <Link className="button secondary" href="#goi-nap">Xem bảng giá</Link>
          </div>
        </div>
      </section>

      <section className="shell section">
        <h2>Thế giới game</h2>
        <p>Đường qua Lĩnh Vân bắt đầu ở những cánh rừng lạnh và kéo lên các đèo cao. Thành cổ là nơi người đi đường dừng chân trước chuyến vượt núi.</p>
        <div className="two-column">
          <Picture file="rung-suong.jpg" alt="Rừng Casentinesi phủ sương" />
          <Picture file="deo-nui.jpg" alt="Đường đèo giữa núi và mây ở Tyrol" />
        </div>
      </section>

      <section className="shell section" id="lop">
        <h2>Ba lớp nhân vật</h2>
        <ClassStats classes={classes} />
      </section>

      <section className="shell section" id="goi-nap">
        <h2>Bảng giá gói nạp</h2>
        <PackageTable />
      </section>

      <section className="shell section two-column split">
        <div>
          <h2>Chỉ số nhân vật</h2>
          <dl className="stats">
            <div><dt>Cấp nhân vật</dt><dd>1–100</dd></div>
            <div><dt>HP khởi đầu</dt><dd>Theo lớp</dd></div>
            <div><dt>Tên nhân vật</dt><dd>2–50 ký tự</dd></div>
            <div><dt>Mật khẩu</dt><dd>Từ 6 ký tự</dd></div>
          </dl>
        </div>
        <Picture file="ao-giap.jpg" alt="Mũ, găng và giáp thép trưng bày trên vải" />
      </section>

      <section className="shell section two-column split">
        <Picture file="ben-thanh.jpg" alt="Thành Eilean Donan nép bên hồ giữa tuyết" />
        <div>
          <h2>Ba bước vào game</h2>
          <ol className="steps">
            <li>Đăng ký tài khoản.</li>
            <li>Đăng nhập bằng mật khẩu.</li>
            <li>Tạo nhân vật lớp bạn chọn.</li>
          </ol>
          <Link className="button" href="/dang-nhap">Tạo tài khoản</Link>
        </div>
      </section>
    </main>
  );
}
