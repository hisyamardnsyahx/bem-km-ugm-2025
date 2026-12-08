<div align="center">
  <img src="public/bemkm25-logo.svg" width="180" alt="Logo BEM KM UGM 25"/>
</div>

# BEM KM UGM 25 — Frontend

Frontend untuk website **Badan Eksekutif Mahasiswa Keluarga Mahasiswa Universitas Gadjah Mada periode 2025**.  
Dibangun dengan React, TypeScript, dan Tailwind CSS untuk memberikan tampilan modern, responsif, dan mudah dikembangkan.

---

## Struktur Halaman

Proyek ini terdiri dari beberapa halaman utama:

- **Beranda** → Landing page utama  
- **Ruang Baca** → Artikel, opini, dan berita  
- **Jejak Aksi** → Dokumentasi kegiatan dan program BEM KM  
- **Profil** → Informasi mengenai BEM KM  
- **Tautan Cepat** → Kumpulan tautan penting dan sumber daya  

Halaman autentikasi:  
- **Login** → Halaman login umum  
- **Admin Login** → Halaman login admin  
- **Departemen Login** → Halaman login khusus departemen  

Halaman internal:  
- **Dashboard Admin** → Pengelolaan website oleh admin BEM KM  
- **Dashboard Departemen** → Manajemen program kerja dan anggaran oleh departemen  

---

## Teknologi yang Digunakan

- [React 19](https://react.dev/)  
- [TypeScript](https://www.typescriptlang.org/)  
- [Tailwind CSS 4](https://tailwindcss.com/)  
- [React Router 6](https://reactrouter.com/)  
- [Vite 6](https://vitejs.dev/)  

---

## Cara Menjalankan Proyek

### Prasyarat
- **Node.js** versi 18 atau lebih tinggi  
- **npm** atau **yarn** sebagai package manager  

### Install Dependensi
```bash
npm install
````

### Menjalankan Server Pengembangan

```bash
npm run dev
```

### Build untuk Production

```bash
npm run build
```

---

## Struktur Direktori

```plaintext
/src
  /api          - Konsumsi API dari backend
  /assets       - Gambar, ikon, dan aset statis lainnya
  /components   - Komponen UI
    /auth       - Komponen untuk autentikasi
    /layouts    - Layout global (MainLayout, DashboardLayout, dll.)
    /navigation - Komponen navigasi (Navbar, Footer, Sidebar, dll.)
  /contexts     - Context providers untuk state management global
  /hooks        - Custom hooks (misalnya useAuth, useMatchHeight, dll.)
  /pages        - Halaman utama aplikasi
    /admin      - Halaman dashboard admin
    /auth       - Halaman autentikasi
    /departemen - Halaman dashboard departemen
    /profil     - Halaman profil BEM
  /types        - Definisi tipe untuk TypeScript
  /utils        - Helper functions / utilitas
```
