// Ganti "image" dengan screenshot asli proyek kamu (taruh di /public/projects/)
// dan ganti "link" dengan URL live demo / repository asli.

export const projects = [
  {
    no: "01",
    title: "Renov & Style — Jasa Interior & Exterior",
    category: "Web App · E-commerce Style",
    description:
      "Website pemesanan produk dan jasa interior–exterior dalam satu halaman. Pengguna dapat memilih dan memesan langsung, sementara admin punya dashboard untuk memperbarui status setiap pesanan secara real-time.",
    stack: ["Next.Js", "Node.js", "Supabase", "Tailwind CSS"],
    image: "/projects/renov-style.png",
    link: "https://bit.ly/modulo-space",
    repo: "https://github.com/azize-corbinnn/modulo-space.git", 
  },
  {
    no: "02",
    title: "Aplikasi Keuangan Workshop Interior",
    category: "Web App · Internal Tool",
    description:
      "Aplikasi pencatatan keuangan untuk workshop interior & exterior: input proyek, pemasukan, pengeluaran, dan stok barang. Dilengkapi tabel riwayat transaksi dan ekspor laporan ke PDF secara otomatis.",
    stack: ["React Native", "Node.js", "jsPDF", "Supabase"],
    image: "/projects/keuangan-workshop.png",
    repo: "https://github.com/azize-corbinnn/MJF-Finance-1.0.4.git",
  },
  {
    no: "03",
    title: "OilChange — Pengingat Ganti Oli",
    category: "Mobile App",
    description:
      "Aplikasi mobile pengingat jadwal ganti oli kendaraan. Pengguna mengisi jarak tempuh dan interval, lalu fitur pelacakan GPS mencatat jarak berkendara secara otomatis tanpa input manual.",
    stack: ["React Native", "GPS / Geolocation API"],
    image: "/projects/oilchange.png",
    repo: "https://github.com/azize-corbinnn/oil-change.git",
  },
  {
    no: "04",
    title: "Katalog Interior & Exterior",
    category: "Landing Page · Catalog",
    description:
      "Website katalog produk dan jasa interior–exterior. Setiap pemesanan diarahkan otomatis ke WhatsApp, cocok untuk bisnis yang ingin proses tanya–pesan yang cepat dan personal.",
    stack: ["HTML", "CSS", "JavaScript"],
    image: "/projects/katalog-interior.png",
    repo: "https://github.com/azize-corbinnn/Mulya-Jaya-Furniture.git",
  },
];
