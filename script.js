// ========================================
// script.js untuk Wisata Pura Batu Bolong
// ========================================

// 1️⃣ Loader Animasi
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  if (loader) loader.style.display = "none";
});

// 2️⃣ AOS Animation (fade-up, fade-down, dll)
if (typeof AOS !== "undefined") {
  AOS.init({ duration: 800, once: true });
}

// 3️⃣ Dark Mode Otomatis + Manual Toggle
const darkToggle = document.getElementById("darkToggle");
if (darkToggle) {
  const body = document.body;

  // Auto aktif malam hari
  const hour = new Date().getHours();
  if (hour >= 18 || hour < 6) body.classList.add("dark");

  // Tombol toggle manual
  darkToggle.addEventListener("click", () => {
    body.classList.toggle("dark");
    darkToggle.innerText = body.classList.contains("dark") ? "☀" : "🌙";
  });
}

// 4️⃣ Fitur cuaca & biaya perjalanan (detail.html)
const btnCuaca = document.getElementById("btnCuaca");
const btnBiaya = document.getElementById("btnBiaya");
const output = document.getElementById("output");

if (btnCuaca && output) {
  btnCuaca.onclick = () => {
    const kondisi = ["Cerah", "Cerah Berawan", "Berawan", "Hujan Ringan"];
    const acak = kondisi[Math.floor(Math.random() * kondisi.length)];
    const suhu = 28 + Math.floor(Math.random() * 4);
    output.innerText = 🌤 Cuaca saat ini di Senggigi: ${acak}, ${suhu}°C;
  };
}

if (btnBiaya && output) {
  btnBiaya.onclick = () => {
    const jarak = 10;
    const tarif = 2500;
    const total = jarak * tarif;
    output.innerText = 🚗 Estimasi biaya perjalanan dari Mataram: Rp ${total.toLocaleString()};
  };
}

// 5️⃣ Validasi Form (kontak.html)
const formKontak = document.getElementById("formKontak");
if (formKontak) {
  formKontak.addEventListener("submit", (e) => {
    e.preventDefault();
    const nama = document.getElementById("nama").value;
    const email = document.getElementById("email").value;
    const pesan = document.getElementById("pesan").value;
    if (!nama || !email || !pesan) {
      alert("⚠ Mohon isi semua kolom sebelum mengirim!");
      return;
    }
    alert(🎉 Terima kasih, ${nama}! Pesan kamu sudah kami terima.);
    formKontak.reset();
  });
}