# Kantor Notaris Andi Rahmah, S.H., M.Kn.

Portal kantor notaris yang menautkan staf ke folder berkas di **Nextcloud**.


## Kebutuhan
- Node.js 20 atau lebih baru
- Nextcloud dengan folder **Akta-Klien** dan **Template**

## Konfigurasi
Semua pengaturan ada di file `.env`.

## Menjalankan tanpa Docker
```
npm install
npm start
```
Aplikasi berjalan di port **5001**. Endpoint cek kesehatan: `/health`.

## Tugas
Repository ini **belum memiliki Dockerfile** dan **konfigurasinya belum benar**.
Perbaiki konfigurasi, tulis Dockerfile, lalu jalankan aplikasi sebagai container.
