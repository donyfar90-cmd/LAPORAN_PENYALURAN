# 4. Rekap Penyaluran (`com.rekap.penyaluran.app`)

Aplikasi rekap yang **membaca semua data dari Server** (yang diinput Admin di Aplikasi Induk dan dilaporkan Petugas)
dan ikut berubah otomatis bila Admin merevisi data.

- Buka **Pengaturan & Sync** -> isi **URL Worker** dan **API Key** yang sama dengan Induk & Petugas (default `SIBANSOS2026`).
- Auto-Sync aktif tiap 20 detik, saat aplikasi dibuka, dan saat sinyal kembali.
- Data yang diubah/ditambah/dihapus di Rekap ikut terkirim ke Server -> tampil di Induk & Petugas.
- Build APK: unggah isi folder ini ke repository GitHub, lalu unduh APK dari tab **Actions**.
