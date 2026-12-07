# Cafe Pingopi — Aplikasi Point of Sale (POS) & Pemesanan Menu

Proyek **UAS Project Based Learning — Mata Kuliah Dasar Pemrograman (Kelas TRPL)**  
Implementasi program **TypeScript** terkompilasi ke **JavaScript**, dipadukan dengan antarmuka web **HTML & CSS**.

---

## 1. Identitas Kelompok
> *(Silakan lengkapi nama & NIM anggota kelompok sebelum pengumpulan ke GitHub)*
- Anggota 1: `[Nama Lengkap]` — `[NIM]`
- Anggota 2: `[Nama Lengkap]` — `[NIM]`
- Anggota 3: `[Nama Lengkap]` — `[NIM]`

## 2. Profil Singkat Mitra & Permasalahan
- **Nama Mitra:** Cafe Pingopi
- **Permasalahan:** Pencatatan pesanan menu (Paketan, Makanan, Minuman, Snack Ringan), perhitungan diskon/pajak, serta pembuatan struk pembayaran masih dilakukan secara manual sehingga rawan salah hitung kembalian dan lambat saat jam ramai.
- **Solusi:** Sistem POS berbasis web dengan logika bisnis **TypeScript** yang mencakup:
  - Pemilihan menu 4 kategori (**Paketan**, **Makanan**, **Minuman**, **Snack Ringan**) + fitur pencarian.
  - Pilihan layanan (**Dine In**, **Take Away**, **Delivery**) & nomor meja.
  - Perhitungan otomatis **Subtotal**, **Diskon Promo** (`PINGOPI10`, `HEMAT5K`), **Pajak 10%**, dan **Total Bayar**.
  - 3 metode pembayaran (**Tunai** dengan hitung kembalian, **Kartu Debit/Kredit**, dan **QRIS**).
  - **Struk Pembayaran** digital yang dapat dicetak (`Cetak Struk`) atau disalin teksnya, serta **Riwayat Struk**.

## 3. Analisis Kebutuhan (Input - Proses - Output)
- **Input:** Pilihan menu & jumlah (`quantity`), kata kunci pencarian, kategori menu, kode promo, tipe layanan & meja, nama pelanggan, serta metode pembayaran (nominal tunai / 4 digit kartu / QRIS).
- **Proses:**
  1. Menyaring menu berdasarkan kategori dan kata kunci (`filterMenuItems`).
  2. Mengelola keranjang pesanan dan mencegah duplikasi baris item (`addItemToCart`, `updateCartItemQuantity`).
  3. Menghitung subtotal, diskon, pajak 10%, dan total (`calculateOrderSummary`).
  4. Memvalidasi pembayaran & menghitung kembalian (`validateAndProcessPayment`).
- **Output:** Ringkasan pesanan real-time, pesan validasi jika input tidak valid, serta **Struk Pembayaran** (`Receipt`) dan **Riwayat Transaksi**.

## 4. Desain Logika (Flowchart)
```mermaid
flowchart TD
    A[Mulai] --> B[Pilih Menu: Paketan / Makanan / Minuman / Snack]
    B --> C[Tambah ke Keranjang]
    C --> D[Hitung Subtotal, Diskon Promo, Pajak 10%, Total]
    D --> E{Pilih Metode Pembayaran}
    E -->|Tunai| F[Input Uang Tunai & Cek >= Total]
    E -->|Kartu| G[Input 4 Digit Terakhir Kartu]
    E -->|QRIS| H[Konfirmasi QRIS]
    F --> I{Valid?}
    G --> I
    H --> I
    I -->|Tidak| J[Tampilkan Pesan Error] --> E
    I -->|Ya| K[Buat & Tampilkan Struk Pembayaran]
    K --> L[Simpan ke Riwayat & Selesai]
```

## 5. Struktur File Proyek
- `index.html` — Struktur halaman utama POS & modal struk pembayaran.
- `styles.css` — Desain UI/UX modern bernuansa hijau emerald/mint.
- `src/types.ts` — Definisi `interface` & `type` TypeScript.
- `src/menuData.ts` — Data menu Cafe Pingopi (16 menu dalam 4 kategori) & kode promo.
- `src/posLogic.ts` — Fungsi logika bisnis murni (filter, keranjang, kalkulasi, validasi pembayaran, format struk).
- `src/app.ts` — Kontroler DOM yang menghubungkan TypeScript ke halaman web.
- `src/tests.ts` — Pengujian otomatis kondisi normal & kondisi batas di Terminal.
- `dist/*.js` — Hasil kompilasi JavaScript dari TypeScript (`tsc`).

## 6. Cara Menjalankan di VS Code & Terminal
1. Buka folder proyek ini di **Visual Studio Code**.
2. Buka Terminal (`Ctrl + ~`), lalu kompilasi TypeScript ke JavaScript:
   ```bash
   npx tsc
   ```
3. Jalankan pengujian logika TypeScript melalui Terminal:
   ```bash
   npm test
   ```
4. Jalankan website di browser menggunakan ekstensi **Live Server** pada `index.html` atau jalankan server lokal:
   ```bash
   npx serve .
   ```
