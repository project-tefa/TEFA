// Fungsi utama untuk memuat halaman
async function loadPage(page) {
  const content = document.getElementById("content");

  // Reset class tiap ganti halaman
  content.className = "";

  // ===============================
  // Halaman Beranda (Home)
  // ===============================
  if (page === "home") {
    content.classList.add("hero");
    content.innerHTML = `
      <div class="hero-content">
        <h2>Jumlah Peserta</h2>
        <p>Berikut jumlah peserta yang mengikuti seminar VCC (Voca Career Center)</p>
        <button onclick="loadPage('peserta')">Lihat Peserta</button>
      </div>
    `;
    return;
  }

  // ===============================
  // Halaman Data (peserta, jadwal, mitra, laporan)
  // ===============================
  try {
    // Ambil file JSON dari folder data/
    const res = await fetch(`data/${page}.json`);

    // Jika file tidak ditemukan
    if (!res.ok) throw new Error("File JSON tidak ditemukan");

    const data = await res.json();

    // Deteksi apakah data berupa objek { title, items } atau array langsung
    const title =
      data.title ||
      `Daftar ${page.charAt(0).toUpperCase() + page.slice(1)}`;
    const items = Array.isArray(data) ? data : data.items;

    // Jika data kosong
    if (!items || items.length === 0) throw new Error("Data kosong");

    // Buat tabel HTML
    let html = `
      <div class="table-container">
        <h2>${title}</h2>
        <table>
          <thead>
            <tr>
    `;

    // Buat header tabel dari kunci objek pertama
    Object.keys(items[0]).forEach((key) => {
      html += `<th>${key}</th>`;
    });

    html += `</tr></thead><tbody>`;

    // Isi data baris demi baris
    items.forEach((row) => {
      html += `<tr>`;
      Object.values(row).forEach((val) => {
        html += `<td>${val}</td>`;
      });
      html += `</tr>`;
    });

    html += `</tbody></table></div>`;

    // Tampilkan ke dalam kontainer utama
    content.innerHTML = html;
  } catch (err) {
    console.error("Error:", err);
    content.innerHTML = `
      <div class="table-container">
        <h2>Halaman Tidak Ditemukan</h2>
        <p>Data untuk halaman <strong>${page}</strong> tidak tersedia.</p>
      </div>
    `;
  }
}

// Jalankan halaman awal saat pertama kali dibuka
window.addEventListener("DOMContentLoaded", () => {
  loadPage("home");
});
