# Sora City - Design System (sumber acuan)

Konsep: **Papan Informasi Kota Sayama** - rambu kota + papan pengumuman. Halaman Web Dev = malam di Sayama.
Identitas tetap: logo **SR** (gabungan huruf S dan R, bukan petir), maskot **rubah putih** (dipakai hemat). Tanpa emoji.

## Warna
| Token | Nilai | Pakai untuk |
|---|---|---|
| --p | #398BEB | Biru utama (isi besar, indikator, glow) |
| --p-strong | #1F64B8 | Teks kecil / tombol berisi teks (kontras >= 4.5:1) |
| --s | #A9D1FF | Biru muda (aksen di latar gelap) |
| --bg | #F4F8FF | Latar terang |
| --dk / --board | #142B4D / #0F2140 | Biru tua, papan |
| --paper | #F7F6EF | Kertas pengumuman |
Aturan: teks putih hanya di atas #2A73CC atau lebih gelap.

## Tipografi
Sora (judul, 600/800) - Inter (isi, 16px/1.6) - Space Mono (label teknis). Ukuran teks minimal **12px**.

## Token (css/style.css, bagian "TOKEN DESAIN")
- Radius: --r-sm 8 / --r-md 12 / --r-lg 16 / --r-xl 24 / --r-pill
- Durasi: --t-fast .2s / --t-base .3s / --t-slow .5s
- Bayangan berulang: --sh-card, --sh-soft
- Breakpoint: **600px** (HP) dan **860px** (tablet; menu pindah ke bawah + tombol "Lainnya")

## Aturan komponen
- Area sentuh >= 44px untuk menu utama dan tombol. Fokus keyboard harus terlihat.
- Animasi: gerak menyampaikan arti; hormati prefers-reduced-motion. Musik default MATI.
- Ikon: SVG (garis, 1.8px). Ikon rank: crown | gem | star | ticket (RANK_ICON di js/script.js).

## Tempat edit
Konten & pengaturan: js/data.js (CONFIG, NAV, NAV_MORE, FEATURES, GALLERY, STAFF, CREATORS, RANKS).
