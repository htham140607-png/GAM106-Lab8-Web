const commons = "https://commons.wikimedia.org/wiki/File:";
const creativeCommons = "https://creativecommons.org/";

const images = [
  ["thanh-tri.jpg", "Eric Kilby", "CC BY-SA 4.0", "licenses/by-sa/4.0/", "Storm_Clouds_by_Eilean_Donan.jpg"],
  ["rung-suong.jpg", "Adres89", "CC BY-SA 4.0", "licenses/by-sa/4.0/", "Forest_Fog.jpg"],
  ["deo-nui.jpg", "Tiia Monto", "CC BY-SA 3.0", "licenses/by-sa/3.0/", "Fog_on_mountain.jpg"],
  ["chien-binh.jpg", "Saffron Blaze", "CC BY-SA 3.0", "licenses/by-sa/3.0/", "Knight-in-Shining-Armour.jpg"],
  ["phap-su.jpg", "Louis Rhead", "Public domain", "publicdomain/mark/1.0/", "Merlin_by_Louis_Rhead.jpg"],
  ["cung-thu.jpg", "Penny Mayes", "CC BY-SA 2.0", "licenses/by-sa/2.0/", "Mediaeval_archery_reenactment.jpg"],
  ["ao-giap.jpg", "Nenad Stojković (Shixart1985)", "CC BY 2.0", "licenses/by/2.0/", "Display_of_medieval_armor_pieces_on_a_cloth_at_a_historical_reenactment_event.jpg"],
  ["ben-thanh.jpg", "Asad Iqbal", "CC BY-SA 4.0", "licenses/by-sa/4.0/", "Eilean_Donan_Castle,_Dornie.jpg"],
];

export default function ImageCreditsPage() {
  return (
    <main className="shell interior">
      <h1>Nguồn ảnh</h1>
      <p>Ảnh được đổi tên và có thể được thu nhỏ, nén lại hoặc cắt theo khung hiển thị.</p>
      <ul className="credits">
        {images.map(([file, author, license, licensePath, source]) => (
          <li className="panel" key={file}>
            <h2>{file}</h2>
            <p>{author}</p>
            <div className="actions">
              <a href={creativeCommons + licensePath}>{license}</a>
              <a href={commons + encodeURIComponent(source)}>Trang ảnh gốc</a>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
