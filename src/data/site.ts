// Single source for contact details, prices and specs shown on the site.
// Prices: Assets/2. Harga SRP KEINONE November 2026.jpg. Specs: Assets/3. Spesifikasi (datasheet LG6780, November 2026).
// Room capacity and area: Assets/4. Foto/Foto Produk 55-98 (KEINONE SKU cards, estimates).
// Warranty and service area: owner, task GC-H1LGUPYTMFXX (2 years, no scope yet; Indonesia only, focus Jabodetabek).

export const site = {
  name: 'Interactive Flat Panel Pratama',
  url: 'https://interactiveflatpanelpratama.com',
  company: 'CV. Galaksi Mitra Pratama',
  companyUrl: 'https://www.galaksimitrapratama.com/',
  phoneDisplay: '+62 812-5268-5895',
  phoneE164: '+6281252685895',
  priceDate: 'November 2026',
  warranty: 'Garansi 2 tahun',
  warrantyYears: 2,
  /** Jabodetabek, shown on the home page and in Organization `areaServed`. */
  serviceAreas: ['Jakarta', 'Bogor', 'Depok', 'Tangerang', 'Bekasi'],
};

/** WhatsApp link with a prefilled message; `code` tells the owner which button was used. */
export function wa(code: string, text = 'Halo CV. Galaksi Mitra Pratama, saya ingin penawaran interactive flat panel KEINONE.') {
  return `https://wa.me/${site.phoneE164.slice(1)}?text=${encodeURIComponent(`${text} (Kode: ${code})`)}`;
}

export const rupiah = (n: number) => `Rp${n.toLocaleString('id-ID')}`;
/** 21900000 -> "Rp21,9 juta" */
export const juta = (n: number) => `Rp${(n / 1e6).toLocaleString('id-ID', { maximumFractionDigits: 1 })} juta`;

export type Size = {
  inch: number;
  price: number;
  stand: number;
  widthMm: number;
  people: string;
  areaM2: string;
  use: string;
};

// widthMm = overall width from the datasheet. The 85" sheet repeats the 86" figures.
export const sizes: Size[] = [
  { inch: 55, price: 21_900_000, stand: 2_000_000, widthMm: 1258, people: '4 sampai 10', areaM2: '8 sampai 10', use: 'Ruang diskusi kecil, ruang kerja pribadi' },
  { inch: 65, price: 26_900_000, stand: 2_000_000, widthMm: 1483, people: '8 sampai 20', areaM2: '10 sampai 20', use: 'Ruang rapat, kelas kecil' },
  { inch: 75, price: 32_900_000, stand: 2_000_000, widthMm: 1705, people: '10 sampai 20', areaM2: '15 sampai 30', use: 'Ruang rapat kantor, ruang kelas' },
  { inch: 85, price: 43_500_000, stand: 2_000_000, widthMm: 1952, people: '20 sampai 40', areaM2: '30 sampai 40', use: 'Ruang rapat besar, ruang pelatihan' },
  { inch: 86, price: 44_500_000, stand: 2_000_000, widthMm: 1952, people: '20 sampai 40', areaM2: '30 sampai 40', use: 'Kelas besar, boardroom' },
  { inch: 98, price: 70_000_000, stand: 2_500_000, widthMm: 2215, people: '30 sampai 60', areaM2: '50 sampai 70', use: 'Aula, ruang kuliah, boardroom besar' },
];

export const minPrice = Math.min(...sizes.map((s) => s.price));
export const maxPrice = Math.max(...sizes.map((s) => s.price));

export const specs: [string, string][] = [
  ['Layar', '4K UHD 3840 × 2160, 60 Hz, kaca anti-glare'],
  ['Sentuh', 'Inframerah 20 titik, respons 8 ms'],
  ['Kecerahan', '350 nits (55 sampai 75 inch), 380 nits (85 sampai 98 inch)'],
  ['Kontras', '4000:1'],
  ['Sistem', 'Android 14, prosesor octa-core 1,2 GHz'],
  ['Memori', 'RAM 8 GB, penyimpanan 128 GB'],
  ['Rapat daring', 'Kamera 48 MP, 8 mikrofon'],
  ['Nirkabel', 'Wi-Fi 2,4 dan 5 GHz, Bluetooth 5.0'],
  ['Port depan', 'USB Type-C, HDMI in, USB touch, 2 × USB 3.0'],
  ['Port belakang', 'HDMI in, HDMI out, RJ45, RS232, USB 2.0, coaxial'],
  ['Slot OPS', 'Tersedia, modul OPS Windows dijual terpisah'],
];

export type Faq = { q: string; a: string };
