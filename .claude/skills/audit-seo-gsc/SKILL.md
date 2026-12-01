---
name: "audit-seo-gsc"
description: "Audit SEO situs dari data Google Search Console dengan 9 analisis berambang angka (CTR, decay, striking distance, kanibalisasi, dead page, brand vs non-brand, cluster, kompetitor, on-page) dan rencana aksi berprioritas."
---

# Audit SEO berbasis Google Search Console (9 analisis)

Tujuan: mengubah data GSC + crawl situs menjadi daftar tindakan berprioritas. Audit dijalankan SEBELUM menulis artikel baru, karena memperbaiki halaman yang sudah punya impresi biasanya lebih cepat menghasilkan klik daripada konten baru.

Setiap temuan di laporan WAJIB diberi label:
- [F] Fakta: angka langsung dari data GSC, crawl, atau sumber yang disebut.
- [I] Interpretasi: kesimpulan dari fakta.
- [A] Asumsi: dugaan yang belum terbukti; sebutkan cara memverifikasinya.

## 1. Kumpulkan data (urut prioritas)

1. **GSC, dua periode setara** (default 28 hari terakhir vs 28 hari sebelumnya; boleh 90 vs 90):
   - Tabel Queries: query, clicks, impressions, CTR, position.
   - Tabel Pages: page, clicks, impressions, CTR, position.
   - Bila tersedia (API/konektor/ekspor Looker Studio): baris **query x page**. Ini wajib untuk analisis kanibalisasi yang akurat.
   - Sumber: konektor/API GSC bila tersedia; jika tidak, minta pengguna mengekspor dari Search Console > Performance > Export (CSV/Google Sheets) untuk masing-masing periode.
2. **Konteks bisnis** (tanyakan bila belum ada): nama bisnis, domain, daftar istilah brand, 3-7 domain kompetitor, halaman uang (layanan/produk/harga/kontak), URL pilar topik, kota/area layanan.
3. **Crawl ringan**: homepage, sitemap.xml, robots.txt, indeks blog, dan halaman teratas (maksimal 50 URL) untuk on-page dan peta tautan internal.
4. **Riset keyword** (opsional): volume/KD dari alat yang tersedia (Google Keyword Planner, DataForSEO, Ahrefs, Semrush). Bila tidak ada, tandai volume sebagai [A] dan pakai impresi GSC sebagai proxy.

### Cek kecukupan data (lakukan dulu)
- Total impresi periode < 1.000 atau total klik < 30: tulis peringatan "data tipis" di ringkasan; turunkan ambang (lihat tiap analisis) dan jangan menarik kesimpulan tren.
- Abaikan baris dengan impresi < 10 untuk semua analisis berbasis posisi/CTR; posisi rata-rata dari 1-9 impresi tidak stabil.
- Data GSC terlambat 2-3 hari; jangan ikutkan 3 hari terakhir.

## 2. Kalibrasi sebelum analisis

### 2a. Istilah brand (wajib dikonfirmasi pengguna)
- Usulkan daftar istilah brand dari nama bisnis dan domain, lalu MINTA KONFIRMASI.
- Buang kata kategori/umum dari daftar brand. Contoh: bisnis "Smart Board Indonesia Solusi" -> istilah brand = "smart board indonesia solusi", "smartboardindonesiasolusi", "sbis"; BUKAN "smart board" atau "smartboard" (itu nama kategori produk).
- Query dihitung brand hanya bila memuat istilah brand utuh (atau ejaan rapat tanpa spasi), bukan sebagian kata.
- Kesalahan label brand merusak analisis 4 dan 6; laporkan bila daftar brand belum dikonfirmasi.

### 2b. Kurva CTR harapan
- Utamakan kurva dari data situs sendiri: median CTR per kelompok posisi (1, 2, 3, 4, 5, 6-7, 8-10, 11-20) dari query NON-BRAND berimpresi >= 20. Pakai kelompok yang punya >= 5 baris.
- Kelompok yang kurang data memakai kurva bawaan (perkiraan industri, kalibrasi ulang bila ada data):

| Posisi | 1 | 2 | 3 | 4 | 5 | 6-7 | 8-10 | 11-20 |
|---|---|---|---|---|---|---|---|---|
| CTR harapan | 28% | 15% | 10% | 7% | 5% | 4% | 2,5% | 1% |

- Sebutkan di laporan kurva mana yang dipakai. SERP dengan AI Overview, iklan, atau Local Pack menurunkan CTR wajar; catat sebagai [A] bila relevan.

## 3. Sembilan analisis

### Analisis 1 - Celah CTR
- Filter: posisi <= 20 DAN impresi >= 50 per periode (data tipis: >= 20).
- Flag bila CTR aktual < 70% x CTR harapan posisi tersebut.
- Potensi klik = impresi x (CTR harapan - CTR aktual). Urutkan menurun.
- Tindakan: tulis ulang title dan meta description (jawab intent, sebut angka/harga/tahun/lokasi bila relevan), cek apakah snippet kalah oleh AI Overview atau Local Pack.
- Tabel: | Halaman/Query | Posisi | Impresi | CTR aktual | CTR harapan | Selisih | Potensi klik/periode |

### Analisis 2 - Content decay
- Bandingkan periode sekarang vs sebelumnya per halaman.
- Flag bila: klik turun >= 30% DAN klik sebelumnya >= 10; ATAU impresi turun >= 30% DAN impresi sebelumnya >= 200.
- Diagnosis:
  - Posisi memburuk >= 2 -> refresh isi (data, kelengkapan, tanggal), tambah tautan internal.
  - Posisi stabil (+/-1) tetapi CTR turun >= 20% relatif -> perbaiki title/meta; cek perubahan fitur SERP.
  - Keduanya -> refresh menyeluruh.
  - Impresi turun serentak di banyak halaman -> curigai musiman, core update, atau masalah teknis sebelum menyalahkan konten.
- Tabel: | Halaman | Klik (lalu -> kini) | Impresi (lalu -> kini) | Posisi (lalu -> kini) | Diagnosis | Tindakan |

### Analisis 3 - Striking distance (hampir halaman 1)
- Query di posisi 11-20 dengan impresi >= 50 (data tipis: >= 20), dan halaman di posisi 8-12.
- Urutkan berdasarkan impresi; utamakan intent komersial (harga, jual, jasa, terdekat, terbaik, vs).
- Tindakan: perluas bagian yang menjawab query, tambah 2-3 tautan internal dari halaman kuat dengan anchor deskriptif, perbaiki title.
- Tabel: | Query | Halaman | Posisi | Impresi | Klik | Langkah berikut |

### Analisis 4 - Kanibalisasi
- Dengan data query x page: untuk setiap query NON-BRAND, flag bila >= 2 URL masing-masing menerima >= 10% impresi query itu DAN keduanya di posisi <= 30.
- Tanpa data query x page: kelompokkan artikel berdasarkan keyword target/judul yang hampir sama; tandai sebagai [I] kemungkinan kanibalisasi.
- Keputusan: halaman dengan posisi terbaik + klik terbanyak mempertahankan query. Yang lain: gabungkan + redirect 301 bila isinya tumpang tindih; atau bedakan intent (mis. satu jadi "harga", satu jadi "cara memilih").
- Output per query: URL bersaing (posisi, impresi, klik) + rekomendasi gabung/bedakan.

### Analisis 5 - Dead page
- Halaman dengan klik sebelumnya >= 5 (atau impresi >= 100) yang kini 0 klik dan 0 impresi.
- Cek: status HTTP, noindex, canonical ke URL lain, robots.txt, masih ada di sitemap.
- Tindakan: 404/410 -> pulihkan atau redirect 301 ke halaman paling relevan; noindex tak sengaja -> cabut; hidup dan terindeks -> cek kanibalisasi.
- Tabel: | Halaman | Sinyal sebelumnya | Status indeks | Dugaan penyebab | Tindakan |

### Analisis 6 - Brand vs non-brand
- Pakai daftar brand terkonfirmasi (2a). Rasio = klik non-brand / total klik.
- Penilaian: > 60% sehat; 40-60% sedang; < 40% terlalu bergantung pada brand (mesin konten adalah prioritas).
- Tampilkan 10 query non-brand teratas: inilah yang paling layak diperkuat.

### Analisis 7 - Topic cluster
- Petakan konten ke cluster: 1 pilar (topik luas, intent komersial) + 4-8 artikel pendukung yang saling tertaut.
- Flag: cluster tipis (pilar dengan < 4 pendukung), cluster hilang (topik penting tanpa konten), halaman yatim (0 tautan internal masuk).
- Untuk tiap cluster: pilar, artikel pendukung yang ada, 4-8 keyword pendukung yang belum ada (volume bila tersedia), rencana tautan (pendukung -> pilar, pilar -> pendukung).
- Tabel: | Cluster/pilar | Pendukung yang ada | Keyword pendukung yang belum ada | Celah tautan internal |

### Analisis 8 - Celah kompetitor
- Untuk tiap kompetitor (3-7): baca sitemap/indeks blog dan kategori layanan; uji query beli (harga, jual, jasa + kota, terbaik, vs) di pencarian.
- Catat topik/halaman yang mereka punya dan situs ini tidak. Prioritaskan intent komersial dan lokal.
- Jangan menyalin konten kompetitor; jangan menautkan ke kompetitor di artikel.
- Tabel: | Kompetitor | Topik/halaman mereka | Ada di situs ini? | Peluang (volume/impresi, intent) | Prioritas |

### Analisis 9 - On-page dasar
- Title: ada, unik, 50-60 karakter (atau <= ~580 px), istilah utama di depan.
- Meta description: ada, unik, 140-160 karakter, mengajak klik.
- Tepat satu H1; urutan H2/H3 logis.
- Tautan internal: setiap halaman penting punya >= 1 tautan masuk dan keluar; tidak ada halaman yatim.
- Indeksabilitas: tidak diblokir robots.txt/noindex, canonical wajar, ada di sitemap.
- Dasar: HTTPS, alt text gambar, halaman tidak terlalu berat (catat bila jelas lambat; audit kecepatan penuh di luar cakupan).
- Tabel: | Halaman | Masalah | Tingkat (Tinggi/Sedang/Rendah) | Perbaikan |

## 4. Prioritas tindakan
Skor tiap tindakan = Dampak (1-3) x Kemudahan (1-3); urutkan menurun. Pemetaan:
- CTR, striking distance, decay pada halaman yang ada -> optimasi halaman (title/meta/isi/tautan).
- Kanibalisasi -> gabung + 301 atau bedakan intent.
- Cluster/kompetitor yang hilang -> artikel baru (serahkan ke skill penulis-artikel-seo bila tersedia).
- Halaman yatim -> tambah tautan internal.
- On-page -> perbaikan langsung di CMS.
Setiap temuan harus punya tindakan; temuan tanpa tindakan dihapus dari laporan.

## 5. Format laporan
```
# Audit SEO: [domain]
Periode: [mulai] s.d. [akhir] vs [periode pembanding] | Sumber data: [GSC API/ekspor] | Kurva CTR: [situs sendiri/bawaan]

## Ringkasan
- Peringatan data (bila ada)
- N peluang CTR (perkiraan +X klik/periode)
- N halaman decay | N query striking distance | N kanibalisasi | N dead page
- Kesehatan non-brand: SEHAT/SEDANG/PERLU PERBAIKAN (rasio X%)
- N cluster perlu dibangun | N celah kompetitor | N masalah on-page
- Satu hal terpenting yang dikerjakan lebih dulu: ...

## 1-9. [tabel tiap analisis, dengan label F/I/A]

## Rencana aksi berprioritas
1. [tindakan] - dampak/kemudahan - halaman/query - pemilik

## Asumsi & data yang masih dibutuhkan
```
Tawarkan ekspor CSV per tabel bila pengguna memintanya.

## 6. Aturan
- Jangan mengarang volume, posisi, atau klik. Data yang tidak ada ditulis "tidak tersedia".
- Jangan menyimpulkan penyebab penurunan tanpa membandingkan periode; tulis sebagai [A] bila belum terbukti.
- Jangan menyarankan skema tukar tautan, PBN, atau tautan berbayar tanpa rel="sponsored".
- Untuk data besar, kerjakan tiap analisis terpisah dan hanya bawa tabel hasilnya ke laporan akhir.