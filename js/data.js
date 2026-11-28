/* =========================================================
   SORA CITY — DATA & PENGATURAN
   Semua yang sering diubah ada di file ini. Tidak perlu
   menyentuh script.js atau style.css untuk update konten.
   ========================================================= */

const CONFIG = {
  ip: "play.sorasmp.my.id",
  port: "",                       // kosongkan jika port default (25565)
  waNumber: "62085712000705",                   // WAJIB diisi untuk tombol beli rank. Format: 628123456789 (tanpa +)
  statusApi: "https://api.mcsrvstat.us/3/"
};

// Latar hero (bergantian otomatis). Tambah/hapus foto sesuka hati.
const HERO_SLIDES = [
  "assets/img/sora-mount.webp",
  "assets/img/sayama-gedung.webp",
  "assets/img/billiard.webp"
];

// Video cinematic untuk latar hero. Taruh file di assets/video/hero.mp4.
// Jika file tidak ada / gagal dimuat, otomatis memakai foto HERO_SLIDES di atas. Kosongkan ("") untuk memakai foto saja.
const HERO_VIDEO = "assets/video/testi4.mp4";
// Bagian video yang dipertahankan di layar HP (video lebar dipotong di sisi kiri/kanan): "50% 50%" = tengah, "20% 50%" = lebih ke kiri, "80% 50%" = lebih ke kanan.
const HERO_FOCUS = "50% 50%";

// Tautan komunitas
const COMMUNITY = [
  { name: "Discord",          note: "Ngobrol & dapat bantuan", url: "https://discord.gg/bkDHcBhjf" },
  { name: "Grup WhatsApp",    note: "Gabung grup pemain",      url: "https://chat.whatsapp.com/JXnPsjsN4wk39DurPaMwk6" },
  { name: "Saluran WhatsApp", note: "Info & pengumuman",       url: "https://whatsapp.com/channel/0029VacQ78RF6smzsbKUXN1S" },
  { name: "TikTok",           note: "@sora_city",              url: "https://www.tiktok.com/@sora_city?is_from_webapp=1&sender_device=pc" }
];

// Fitur — tambah objek baru untuk fitur baru. img: kosongkan jika belum ada foto.
// Kalau lebih dari 4 fitur, otomatis dibagi jadi 2 baris geser. Foto yang belum ada otomatis tampil sebagai kotak huruf.
const FEATURES = [
  { name: "Fishing",  desc: "Memancing santai di perairan kota Sora.", img: "assets/img/mancing2.webp" },
  { name: "Billiard", desc: "Main biliar bersama pemain lain di ruang billiard.", img: "assets/img/billiard.webp" },
  { name: "Dukcapil",      desc: "Sistem kartu identitas untuk setiap pemain.", img: "assets/img/buatktp.webp" },
  { name: "Farmer",   desc: "Bertani dan menghasilkan di kota.", img: "assets/img/farmer2.webp" },
  { name: "PvP",      desc: "Arena adu kemampuan dengan pemain lain.", img: "assets/img/pvp.webp" },
  { name: "Mine Area", desc: "Area khusus untuk menambang.", img: "assets/img/miner1.webp" },
  { name: "Lumberjack Area", desc: "Area khusus untuk menebang pohon.", img: "assets/img/pohon.webp" },
  { name: "Food Shop", desc: "Toko makanan di kota Sora.", img: "assets/img/food.webp" },
  { name: "Sekolah",  desc: "Gedung sekolah di kota Sora.", img: "assets/img/sekolah4.webp" }
];

// Galeri — src kosong = slot "foto menyusul". rot = kemiringan foto (derajat).
const GALLERY = [
  { src: "assets/img/soramount1.webp",   cap: "Sora Mount",        rot: -2 },
  { src: "assets/img/sayama-gedung.webp", cap: "Gedung sekolah di SoraCity",  rot: 1.5 },
  { src: "assets/img/billiard.webp",     cap: "Ruang Billiard",    rot: -1 },
  { src: "assets/img/cosmetic.webp", cap: "Sora Cosmetic",       rot: 2 },
  { src: "assets/img/mancing.webp", cap: "Sora Fising",  rot: -1.5 },
  { src: "assets/img/foto2.webp", cap: "Warga Sora",      rot: 1 },
  { src: "assets/img/pvp.webp",        cap: "Arena PvP",        rot: -1.5 },
  { src: "assets/img/foto1.webp",       cap: "Warga Sora 2025-2026",        rot: 1.5 },
  { src: "assets/img/foto3.webp", cap: "Warga sora 2025",  rot: -1 },
  { src: "assets/img/food.webp",   cap: "Food Shop",        rot: 2 },
  { src: "assets/img/sekolah.webp",    cap: "Sekolah Sora",     rot: -2 },
  { src: "assets/img/farmer.webp",     cap: "Farmer Area",      rot: 1 }
];
// Foto yang filenya belum ada otomatis tampil "foto menyusul". Hapus baris yang tidak dipakai.

// Staff — tampil sebagai kartu KTP.
// CARA MENAMBAH SLOT: salin satu baris { name: ... } di dalam "members" lalu isi datanya.
// CARA MENAMBAH GRUP BARU (misal "Helper"): salin satu blok { group: "...", members: [ ... ] }.
// skin  : URL/path gambar skin atau foto (kosong = inisial)
// tiktok: link profil TikTok  | email: alamat email  (kosong = ikon abu-abu tidak bisa diklik)
const STAFF = [
  { group: "Petinggi", members: [
    { name: "Alexa", role: "Owner", skin: "assets/skins/ale.webp", tiktok: "https://www.tiktok.com/@alexcimonn?_r=1&_t=ZS-9BcLEHkoyKQ", email: "aralexsa18@gmail.com", desc: "Alexa adalah Owner SoraCity" },
    { name: "Miuxa", role: "Co-Owner", skin: "assets/skins/miuxa2.webp", tiktok: "https://www.tiktok.com/@rownmiu?_r=1&_t=ZS-9BcJa5aEdFa", email: "mareditz64@gmail.com", desc: "Miuxa adalah Co-Owner SoraCity." },
    { name: "IanAdhi", role: "CEO-SoraCity", skin: "assets/skins/ian.webp", tiktok: "https://www.tiktok.com/@ian_akihiko?_r=1&_t=ZS-9BcL4t1mEVe", email: "ianadhi.24@gmail.com", desc: "IanAdhi adalah Supervisor SoraCity" },
    { name: "Exu", role: "Ex-Owner", skin: "assets/skins/exu.webp", tiktok: "https://www.tiktok.com/@exu.caelora?is_from_webapp=1&sender_device=pc", email: "", desc: "Exu adalah Mantan Owner SoraCity 2023-2025" }


  ] },
    { group: "Pengembang", members: [
    { name: "Megu", role: "Developer", skin: "assets/skins/megu.webp", tiktok: "https://tiktok.com/@azrae__", email: "azraelorentza@gmail.com", desc: "Megu adalah Developer Utama SoraCity" },
    { name: "Arvyn", role: "Developer", skin: "assets/skins/aeryn.webp", tiktok: "https://www.tiktok.com/@arvynn_1?is_from_webapp=1&sender_device=pc", email: "khalifiazam053@gmail.com", desc: "Arvyn adalah Developer ke2 SoraCity" }
  ] },
  { group: "Admin/staff", members: [
    { name: "Isan", role: "Admin Media", skin: "assets/skins/isan2.webp", tiktok: "https://www.tiktok.com/@isannnnss?_r=1&_t=ZS-9BcSzCY0AGV", email: "ikhsanpratama0895621@gmail.com", desc: "Isan adalah Admin Media" },
  ] },
  
];

// Rank — tampil sebagai tiket
// icon rank: crown | gem | star | ticket (SVG, bisa ditambah di RANK_ICON pada script.js)
const RANKS = [
  { icon: "crown", price: "150K", period: "Permanen",   prefix: "Ultimate, Mythical, Costume",
    perms: ["/teleport", "/ptime", "/pweather", "/nick", "/top"], extra: ["Money 750k", "Permission 70k"] },
  { icon: "gem", price: "70K",  period: "Per bulan",  prefix: "Ultra+, Royal+, Legend+, Premium+",
    perms: ["/speed walk & fly", "/enderchest", "/repair", "/enchant", "/rename", "/feed"], extra: ["Money 350k", "Permission 35k"] },
  { icon: "star", price: "35K",  period: "Per bulan",  prefix: "King, Queen, Starboy, Stargirl",
    perms: ["/fly", "/heal", "/anvil", "/tphere", "/back"], extra: ["Money 175k", "Permission default"] },
  { icon: "ticket", price: "10K",  period: "Per minggu", prefix: "Vip",
    perms: ["/fly", "/heal", "/anvil", "/tphere", "/back"], extra: ["Money 50k", "Permission default"] }
];

const STEPS = [
  ["Buka Minecraft", "Pakai Minecraft Java Edition di PC, atau PojavLauncher / launcher Java lain di Android."],
  ["Pilih versi", "Gunakan versi 1.20.1 sampai versi terbaru yang didukung. Bedrock tidak bisa masuk."],
  ["Tambah server", "Masuk Multiplayer → Add Server, lalu tempel alamat server (tombol Salin IP)."],
  ["Masuk kota", "Simpan, lalu klik Join Server."]
];

// Urutan menu (atas ke bawah). Ubah urutan di sini; nomor menu menyesuaikan otomatis.
const NAV = [
  ["home", "Beranda"], ["about", "Tentang"], ["features", "Fitur"], ["ranks", "Rank"],
  ["gallery", "Galeri"], ["help", "Bantuan"], ["staff", "Staff"], ["creators", "Web Dev"]
];
// Menu yang disembunyikan di bawah tombol "Lainnya" pada layar HP (di desktop semua tetap tampil).
const NAV_MORE = ["gallery", "help", "creators"];

// Halaman khusus dua pendiri (menu "Arsitek"; ganti nama menu di NAV di atas).
// skin       : render skin seluruh badan (PNG transparan)
// skinHover  : render skin Spiderman dengan POSE & UKURAN SAMA persis (muncul seperti bayangan saat kursor di atas skin)
const CREATORS = [
  { name: "Miuxa",    role: "Co-Owner", tagline: "Penentuan konsep akhir, menyesuaikan code, pengembangan tampilan website tingkat lanjut.", skin: "assets/skins/miuxa.webp", skinHover: "assets/skins/sapi.webp", tiktok: "https://www.tiktok.com/@rownmiu?_r=1&_t=ZS-9BcJa5aEdFa", email: "mareditz64@gmail.com" },
  { name: "Isan", role: "Admin-Media", tagline: "Penentuan konsep awal, pengembangan fitur tingkat lanjut, membantu menyesuaikan tampilan website.", skin: "assets/skins/isan.webp", skinHover: "assets/skins/sapi2.webp", tiktok: "https://www.tiktok.com/@isannnnss?_r=1&_t=ZS-9BcSzCY0AGV", email: "ikhsanpratrama0895621@gmail.com" }
];


// Musik latar. Taruh file mp3 di assets/audio/. Kosongkan ("") jika tidak dipakai.
// main     : diputar di Beranda sampai Rank (satu lagu terus nyambung)
// creators : khusus halaman Web Dev (misal lagu Spiderman). Jika kosong, lagu utama tetap jalan.
const MUSIC = {
  main: "assets/audio/main.mp3",
  creators: "assets/audio/spiderman.mp3",
  volume: 0.15            // 0 – 1
};

/* =========================================================
   BANTUAN: PERATURAN, FAQ, CARA BELI RANK
   PENTING: isi di bawah adalah CONTOH awal. Mohon baca dan
   sesuaikan dengan aturan resmi Sora City sebelum dipublikasikan.
   Tambah aturan = tambah teks di "items". Tambah grup = tambah objek.
   Di FAQ, tulis {ip} untuk otomatis diganti alamat server.
   ========================================================= */
const RULES = [
  { group: "Umum", items: [
    "Hormati sesama pemain dan staff. Dilarang menghina, melecehkan, atau menyebar ujaran kebencian.",
    "Dilarang spam chat dan mempromosikan server lain tanpa izin staff.",
    "Ikuti arahan staff saat mereka menangani masalah di server."
  ] },
  { group: "Bermain", items: [
    "Dilarang memakai cheat, hack, atau modifikasi curang (misalnya x-ray, kill aura, atau fly hack).",
    "Dilarang merusak (griefing), mencuri, atau mengganggu bangunan dan barang pemain lain.",
    "Dilarang menyalahgunakan bug atau glitch. Laporkan ke staff.",
    "Jaga konten tetap pantas: tanpa konten dewasa atau kekerasan berlebihan di chat, skin, maupun bangunan."
  ] },
  { group: "Akun & Pembelian", items: [
    "Jaga akunmu dan jangan bagikan password ke siapa pun. Staff tidak akan meminta password.",
    "Beli rank hanya lewat tombol Beli via WhatsApp di halaman Rank. Waspada penipuan.",
    "Pelanggaran dapat berujung peringatan, mute, kick, hingga ban sesuai berat pelanggaran."
  ] }
];
const RULES_NOTE = "Peraturan dapat berubah sewaktu-waktu. Jika ada yang kurang jelas, tanyakan ke staff lewat Discord atau grup WhatsApp.";

const FAQ = [
  { q: "Bagaimana cara masuk ke server?", a: "Pakai Minecraft Java Edition, tambahkan server dengan alamat <b>{ip}</b>, lalu klik Join Server. Langkah lengkapnya ada di <a href=\"#gabung\">Cara Gabung</a> di Beranda." },
  { q: "Edisi dan versi Minecraft apa yang didukung?", a: "Hanya Java Edition, versi 1.20.1 sampai versi terbaru yang didukung. Bedrock Edition tidak bisa masuk." },
  { q: "Bisa main lewat HP?", a: "Bisa di Android dengan launcher Java seperti PojavLauncher. Kelancarannya bergantung pada spesifikasi HP-mu." },
  { q: "Apakah Sora City server roleplay?", a: "Bukan. Sora City adalah server kota yang santai: menjelajah, ngobrol, dan ikut berbagai aktivitas tanpa aturan roleplay yang kaku." },
  { q: "Bagaimana cara membeli rank?", a: "Buka halaman <a href=\"#ranks\">Rank</a>, pilih tiket, lalu tekan Beli via WhatsApp. Pesan berisi rank pilihanmu akan terisi otomatis, tinggal kirim ke admin." },
  { q: "Apa bedanya rank permanen, bulanan, dan mingguan?", a: "Rank permanen dibayar sekali dan berlaku seterusnya. Rank bulanan dan mingguan berlaku selama periodenya dan perlu diperpanjang. Daftar harga ada di halaman <a href=\"#ranks\">Rank</a>." },
  { q: "Bagaimana melapor pemain atau bug?", a: "Hubungi staff lewat Discord atau grup WhatsApp. Tautannya ada di bagian <a href=\"#komunitas\">Komunitas</a> di Beranda." },
  { q: "Tidak bisa masuk server, apa yang harus dicek?", a: "Lihat status di Papan Info pada Beranda. Pastikan alamat <b>{ip}</b> dan versi Minecraft-mu sudah benar. Kalau masih gagal, tanyakan di Discord." }
];

const BUY_STEPS = [
  ["Pilih rank", "Lihat daftar tiket di bawah dan pilih rank yang kamu mau: permanen, bulanan, atau mingguan."],
  ["Tekan tombol beli", "Tekan Beli via WhatsApp pada tiket. Pesan berisi rank pilihanmu terisi otomatis."],
  ["Kirim ke admin", "Kirim pesannya dan tambahkan nama in-game (IGN) agar rank mudah diproses."],
  ["Ikuti arahan admin", "Admin akan memberi tahu cara pembayaran dan mengaktifkan rank di akunmu."]
];
const BUY_NOTE = "<strong>Waspada penipuan.</strong> Beli rank hanya lewat tombol Beli via WhatsApp di halaman ini. Staff tidak pernah meminta password akunmu.";
