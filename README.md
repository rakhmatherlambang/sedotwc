# Chika Mandiri - Jasa Sedot WC & Saluran Mampet JABODETABEK

Proyek ini adalah sistem *landing page* dan profil perusahaan untuk **Chika Mandiri**, penyedia jasa sedot WC dan pelancaran saluran mampet profesional di area JABODETABEK.

Awalnya dibangun menggunakan **Laravel + React (Inertia.js)**, proyek ini telah dimigrasi sepenuhnya ke **Next.js (App Router)** untuk performa, SEO, dan *Developer Experience* yang lebih baik.

## 🚀 Teknologi yang Digunakan

- **Framework:** [Next.js 16+](https://nextjs.org/) (App Router)
- **Library UI:** [React 19+](https://react.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Ikon:** [Lucide React](https://lucide.dev/)
- **Animasi:** [Framer Motion](https://www.framer.com/motion/)
- **Komponen Interaktif:** [Headless UI](https://headlessui.com/)

## 🛠️ Panduan Menjalankan Proyek (Development)

1. Pastikan Anda sudah menginstal Node.js di komputer Anda.
2. Buka terminal dan masuk ke direktori proyek.
3. Instal semua dependensi yang dibutuhkan:

```bash
npm install
```

4. Jalankan *development server*:

```bash
npm run dev
```

5. Buka [http://localhost:3000](http://localhost:3000) di browser Anda untuk melihat hasilnya.

## 📂 Struktur Direktori Utama

- `app/`: Berisi pengaturan App Router Next.js (`layout.tsx`, `page.tsx`, `globals.css`).
- `Components/`: Berisi kumpulan komponen React yang digunakan dalam aplikasi.
  - `Landing/`: Komponen spesifik untuk halaman *landing page* (Hero, Services, About, Contact, dll).
  - `Pages/`: Berisi komponen halaman utama (contoh: `Welcome.jsx` sebagai halaman beranda).
- `public/`: Direktori untuk menyimpan aset publik seperti gambar dan ikon.

## 📝 Catatan Migrasi (Dari Laravel/Inertia ke Next.js)

Proses migrasi yang telah dilakukan mencakup:
- Mengubah *entry point* dari *routing* Laravel/Inertia menjadi `app/page.tsx`.
- Menghapus dependensi dan *import* spesifik `@inertiajs/react` (`Link`, `useForm`, `Head`).
- Mengganti `useForm` dari Inertia dengan implementasi *state* React standar (`useState`).
- Memindahkan *metadata* (SEO) ke dalam konfigurasi `metadata` bawaan Next.js di `app/layout.tsx`.
- Menambahkan *directive* `"use client"` pada komponen-komponen yang menggunakan *hook* React atau pustaka sisi klien (*client-side*).

---
*Dibuat menggunakan create-next-app*
