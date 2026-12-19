# Uji Render Video via GitHub Actions

Menguji klaim dari Threads (@neo56id): render video di VM agen AI lambat
(~122 menit), tapi kalau dilempar ke GitHub Actions (repo publik, gratis)
bisa ~8–10 menit. Tes ini memakai satu komposisi kecil bergaya
Sejarah Indonesia (Remotion, tanpa aset eksternal, tanpa audio).

## Isi proyek

| File | Keterangan |
| --- | --- |
| `src/Composition.tsx` | Komposisi `SejarahIndonesiaTest`: 1080x1920, 30fps, 450 frame (15 detik). Diorama kertas berlapis (bukit, pohon, paviliun, matahari, awan, burung), kartu judul animasi "KEBUN RAYA BOGOR — Sejarah Indonesia Hari 149", watermark SI sepanjang video. |
| `.github/workflows/render.yml` | Workflow: `workflow_dispatch` + push ke `main`, runner `ubuntu-latest`, Node 20, `npm ci`, render ke MP4, catat durasi ke `timing.txt`, upload MP4 + `timing.txt` sebagai artifact `si-render-test` (retensi 7 hari). |
| `out/video.mp4` | Hasil render lokal (baseline). |
| `render-local/timing-local.txt` | Waktu render lokal. |
| `render-local/frame-2s.jpg`, `frame-10s.jpg` | Cuplikan frame hasil render (verifikasi visual). |

## Baseline lokal (sudah terverifikasi 19 Des 2026)

- Mesin: VM ini — 4 CPU, ~7,8 GB RAM, Node v24.22.1, Remotion 4.0.550
- Perintah: `npx remotion render SejarahIndonesiaTest out/video.mp4 --is-production=false`
- **Waktu render lokal: 48 detik** untuk 450 frame 1080x1920
- Output terverifikasi: H.264, 1080x1920, 30fps, durasi 15,0 detik, 744 KB
- Verifikasi visual: frame detik ke-2 menampilkan kartu judul dengan benar;
  frame detik ke-10 menampilkan scene diorama (judul sudah fade-out),
  watermark tampil di kedua frame.

## Cara menjalankan lokal

```bash
cd github-actions-render-test
npm install          # atau npm ci
npx remotion compositions   # cek komposisi terdaftar
npx remotion render SejarahIndonesiaTest out/video.mp4 --is-production=false
```

Catatan: render pertama mengunduh Chromium headless shell milik Remotion
(~102 MB, ke cache Remotion). Kalau unduhan sempat gagal/timeout, ulangi
saja perintahnya — unduhan dilanjutkan otomatis.

## Langkah setelah GitHub tersambung

1. **Buat repo publik baru di GitHub** (mis. `si-render-test`).
   Repo harus publik supaya GitHub Actions gratis tanpa batas menit.
2. **Push proyek ini** ke repo tersebut:
   ```bash
   git init
   git add .
   git commit -m "Uji render SI via GitHub Actions"
   git branch -M main
   git remote add origin https://github.com/<akun>/<repo>.git
   git push -u origin main
   ```
   (Jangan commit folder `node_modules/` dan `out/` — sudah ada di `.gitignore`.)
3. **Jalankan workflow**: di GitHub buka tab **Actions → Render test →
   Run workflow** (atau push apa pun ke `main`).
4. **Unduh artifact** `si-render-test` dari halaman run — berisi
   `video.mp4` dan `timing.txt`.
5. **Bandingkan**: `render_seconds` di `timing.txt` vs baseline lokal
   **48 detik**. Kalau hasil Actions jauh lebih cepat (atau setidaknya
   sebanding) dan video-nya identik (cek MD5/frame), klaim Threads
   terkonfirmasi untuk komposisi Remotion ringan seperti ini.

## Batasan tes ini

- Komposisi uji ini jauh lebih ringan dari episode SI asli (tanpa gambar
  AI, tanpa audio/narasi, tanpa animasi Blender). Hasilnya membuktikan
  alur kerja GitHub Actions + Remotion jalan, bukan kecepatan render
  episode penuh 90 detik.
- Runner gratis `ubuntu-latest` hanya 2 CPU / 7 GB RAM. Episode penuh
  kemungkinan tetap butuh waktu lebih lama; uji lanjutan bisa memakai
  komposisi episode asli 90 detik.
- Tes ini tidak menyentuh blokir region generate video AI (403) — itu
  soal *generate*, bukan *render*.
