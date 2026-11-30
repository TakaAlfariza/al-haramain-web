# Catatan Perubahan (Changelog) - Toko Al Haramain

Dokumentasi riwayat pembaruan, penambahan fitur, dan perbaikan sistem pada aplikasi web Toko Al Haramain (Oleh-Oleh Haji & Umrah).

---

## [Revisi Terkini] - 30 November 2026

### 1. Pengelolaan Paket Parsel (Upload Gambar & Data Lengkap)
* **Upload Foto Otomatis**: Form Tambah dan Edit Paket Parsel di Admin kini menggunakan komponen `ImageUploadField`. Pengguna dapat mengunggah file foto langsung dari galeri HP atau laptop tanpa perlu mengetikkan URL gambar secara manual.
* **Kompresi Gambar Otomatis**: Dilengkapi modul `imageCompression.ts` di sisi klien untuk mengompresi ukuran file foto sebelum dikirim ke server, mencegah error payload terlalu besar.
* **10 Data Dummy Paket Parsel**: Menambahkan 6 varian parsel baru bertema haji & umrah (total 10 data lengkap) dengan rincian isi dan harga resmi di `dummyData.ts` serta database Supabase.

### 2. Desain Ulang Sidebar Admin Mode Mobile (Smartphone)
* **Komponen Baru (`AdminMobileNav.tsx`)**: Drawer navigasi samping khusus perangkat bergerak (Android & iOS).
* **Latar Belakang Solid**: Menggunakan background solid `#FFFFFF` dengan hierarki *z-index* terpisah (`z-[70]` untuk panel drawer dan `z-[60]` untuk backdrop) sehingga tidak ada efek transparan atau buram.
* **Struktur Menu Lengkap**: Seluruh 9 fitur utama (Dashboard, Kategori Produk, Katalog Produk, Paket Parsel, Galeri Foto, Testimoni, Kontak & Lokasi, Kelola Pengguna, Profil Saya) tertata rapi dan pas pada layar smartphone tanpa terpotong.
* **Pembersihan Navigasi**: Menghapus tombol duplikat "Lihat web publik" dari sidebar karena sudah ada pintasan di bilah atas (*top bar*).

### 3. Paginasi & Navigasi Admin Kategori Produk
* **Pencarian Kategori**: Ditambahkan kolom filter pencarian kategori berdasarkan nama, slug, dan kode kategori di Admin Kategori ([kategori/page.tsx](file:///c:/Users/USER/Documents/Project%20Web/webritel/src/app/admin/(dashboard)/kategori/page.tsx)).
* **Paginasi 10 Item**: Menambahkan navigasi halaman (Halaman 1, 2, dst., tombol Sebelumnya/Berikutnya) serta nomor urut dinamis.

### 4. Smooth Scroll ke Atas saat Berpindah Halaman
* **Utilitas Terpadu (`scrollUtils.ts`)**: Fungsi `scrollToTop` untuk menggeser viewport secara halus (*smooth scroll*) ke posisi teratas (`top: 0`) saat berganti halaman.
* **Diterapkan Pada**:
  - Admin Paket Parsel ([parsel/page.tsx](file:///c:/Users/USER/Documents/Project%20Web/webritel/src/app/admin/(dashboard)/parsel/page.tsx))
  - Admin Katalog Produk ([produk/page.tsx](file:///c:/Users/USER/Documents/Project%20Web/webritel/src/app/admin/(dashboard)/produk/page.tsx))
  - Admin Kategori Produk ([kategori/page.tsx](file:///c:/Users/USER/Documents/Project%20Web/webritel/src/app/admin/(dashboard)/kategori/page.tsx))
  - Katalog Parsel Publik ([ParcelExplorerView.tsx](file:///c:/Users/USER/Documents/Project%20Web/webritel/src/components/ParcelExplorerView.tsx))
  - Katalog Produk Publik ([ProductExplorerView.tsx](file:///c:/Users/USER/Documents/Project%20Web/webritel/src/components/ProductExplorerView.tsx))
  - Tab Kategori Beranda ([ProductCatalog.tsx](file:///c:/Users/USER/Documents/Project%20Web/webritel/src/components/sections/ProductCatalog.tsx))

### 5. Reset Otomatis ke Halaman 1 Saat Navigasi Rute
* **Hook Navigasi (`useResetPageOnNavigation`)**: Mengatasi masalah penyimpanan status *Client Router Cache* Next.js dan *Bfcache (Back-Forward Cache)* browser mobile.
* **Perilaku**: Jika pengguna berada di halaman 2 (atau halaman lain), lalu berpindah ke Beranda (Home) atau menu lain dan kembali lagi, halaman akan **selalu otomatis di-reset ke Halaman 1**.

### 6. Optimasi Performa & Perbaikan Bug Sistem
* **Next.js Server Actions Body Size**: Mengonfigurasi `bodySizeLimit: "15mb"` pada `next.config.ts` untuk mengatasi error `Body exceeded 1 MB limit`.
* **Properti Responsif Next.js Image**: Menambahkan prop `sizes` pada semua komponen `<Image fill />` untuk menghilangkan peringatan konsol dan mempercepat *LCP (Largest Contentful Paint)*.
* **Hidrasi React**: Menambahkan `suppressHydrationWarning` pada `layout.tsx` untuk mencegah peringatan mismatch atribut dari ekstensi browser pihak ketiga.

---

## Ringkasan Berkas yang Diperbarui & Ditambahkan

| Berkas | Status | Deskripsi |
| :--- | :---: | :--- |
| `src/lib/scrollUtils.ts` | **Baru** | Utilitas fungsi `scrollToTop` dan hook `useResetPageOnNavigation`. |
| `src/components/admin/AdminMobileNav.tsx` | **Baru** | Komponen drawer navigasi samping admin responsif untuk layar handphone. |
| `CHANGELOG.md` | **Baru** | Dokumentasi catatan pembaruan dan rincian perubahan kode. |
| `src/app/admin/(dashboard)/parsel/page.tsx` | Diperbarui | Integrasi upload foto `ImageUploadField`, smooth scroll, & reset paginasi. |
| `src/app/admin/(dashboard)/produk/page.tsx` | Diperbarui | Smooth scroll paginasi, optimasi responsif gambar, & reset rute. |
| `src/app/admin/(dashboard)/kategori/page.tsx` | Diperbarui | Penambahan fitur pencarian, paginasi 10 item, & smooth scroll. |
| `src/app/admin/(dashboard)/layout.tsx` | Diperbarui | Penggunaan `AdminMobileNav` dan perapian navigasi admin. |
| `src/components/ParcelExplorerView.tsx` | Diperbarui | Smooth scroll dan reset otomatis paginasi ke halaman 1. |
| `src/components/ProductExplorerView.tsx` | Diperbarui | Reset kategori & paginasi serta smooth scroll saat ganti filter. |
| `src/components/sections/ProductCatalog.tsx` | Diperbarui | Smooth scroll ke `#produk` saat mengklik tab kategori di beranda. |
| `src/lib/imageCompression.ts` | Diperbarui | Parameter kompresi foto otomatis sebelum upload. |
| `next.config.ts` | Diperbarui | Konfigurasi batas upload server actions hingga 15MB. |
