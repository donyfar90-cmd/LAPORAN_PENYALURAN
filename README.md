# Rekap Penyaluran & Pendaftar (Android APK)

Aplikasi Android untuk mencatat, memantau jumlah pendaftar yang masuk, serta menandai dan merekap siapa saja yang **Sudah Tersalurkan** maupun **Belum Tersalurkan**.

## Fitur Utama
1. **Dashboard Angka Real-Time**: Total Terdaftar, Jumlah Tersalurkan, Belum Tersalurkan, dan persentase progres.
2. **Filter & Pencarian Cepat**: Tab filter *Semua*, *Tersalurkan*, *Belum*, serta pencarian Nama/ID/Alamat/No HP.
3. **1-Klik Update Status**: Tombol langsung di kartu peserta untuk mengubah status menjadi *Tersalurkan* (otomatis mencatat tanggal & jam penyaluran).
4. **Import & Export Excel (.xlsx/.csv)**: Import daftar pendaftar massal dari Excel dan export laporan hasil penyaluran.
5. **Kirim Rekap via WhatsApp**: Bagikan ringkasan jumlah & daftar penerima yang sudah tersalurkan langsung ke grup WA.
6. **Sinkronisasi Cloud Opsional**: Dilengkapi `backend-worker/worker.js` (Cloudflare Worker + KV) bila ingin data tersinkron antar banyak HP panitia.

## Cara Build APK di GitHub Actions
1. Ekstrak seluruh isi file ZIP ini dan upload ke repository GitHub baru.
2. Buka tab **Actions** pada repository GitHub Anda.
3. Pilih workflow **Build Android Debug APK** (otomatis berjalan saat push) dan unduh hasil `Rekap-Penyaluran-Debug-APK`.
