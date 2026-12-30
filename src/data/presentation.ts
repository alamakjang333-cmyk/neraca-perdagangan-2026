// ============================================================
// VIDEO INTRO (YouTube)
// Tempel link atau ID video di antara tanda kutip. Contoh:
//   "https://youtu.be/XXXXXXXXXXX"
//   "https://www.youtube.com/watch?v=XXXXXXXXXXX"
// Biarkan kosong ("") untuk menampilkan animasi radar dunia.
// ============================================================
export const INTRO_VIDEO_URL = "";

export const TICKER_HEADLINES = [
  "BPS: Neraca Perdagangan RI Jan–Okt 2026 Surplus US$ 12,26 Miliar",
  "AS & India Penopang Surplus Nonmigas",
  "Tantangan Defisit Migas & Lonjakan Impor",
  "Ekspor Jan–Okt 2026 Tembus US$ 249,07 Miliar, Naik 6,56%",
  "Impor Melesat 19,71% — Domini Bahan Baku Industri",
  "Agt 2026: Surplus Bulanan Terbesar US$ 3,55 Miliar",
  "Mei–Jun 2026: Neraca Sempat Tercatat Defisit",
  "91,25% Impor Indonesia Adalah Impor Produktif",
];

export const KPIS = [
  {
    id: 'ekspor',
    label: 'Total Ekspor',
    value: 249.07,
    decimals: 2,
    prefix: 'US$ ',
    suffix: ' M',
    delta: '+6,56% YoY',
    deltaTone: 'positive' as const,
    accent: '#10B981',
  },
  {
    id: 'impor',
    label: 'Total Impor',
    value: 236.81,
    decimals: 2,
    prefix: 'US$ ',
    suffix: ' M',
    delta: '+19,71% YoY',
    deltaTone: 'warning' as const,
    accent: '#F97316',
  },
  {
    id: 'surplus',
    label: 'Surplus Kumulatif',
    value: 12.26,
    decimals: 2,
    prefix: '+US$ ',
    suffix: ' M',
    delta: 'Turun -65,87% vs Jan–Okt 2025',
    deltaTone: 'negative' as const,
    note: 'Jan–Okt 2025: US$ 35,92 M',
    accent: '#F8FAFC',
  },
];

export const MONTHLY_BALANCE = [
  { month: 'Jan', value: 954.3, deficit: false },
  { month: 'Feb', value: 1273.3, deficit: false },
  { month: 'Mar', value: 3321.0, deficit: false },
  { month: 'Apr', value: 89.1, deficit: false },
  { month: 'Mei', value: -1610.2, deficit: true },
  { month: 'Jun', value: -450.5, deficit: true },
  { month: 'Jul', value: 121.9, deficit: false },
  { month: 'Agt', value: 3552.2, deficit: false },
  { month: 'Sep', value: 3356.6, deficit: false },
  { month: 'Okt', value: 1652.4, deficit: false },
];

export interface Partner {
  id: string;
  name: string;
  flag: string;
  type: 'surplus' | 'defisit';
  balance: number; // Miliar US$
  ekspor: string; // Juta US$
  impor: string; // Juta US$
  balanceLabel: string;
  note?: string;
}

export const PARTNERS: Partner[] = [
  {
    id: 'as',
    name: 'Amerika Serikat',
    flag: '🇺🇸',
    type: 'surplus',
    balance: 19.43,
    ekspor: '28.449,9 jt',
    impor: '9.018,6 jt',
    balanceLabel: '+US$ 19,43 M',
    note: 'Penyumbang surplus terbesar — daya beli tinggi & produk olahan bernilai tambah.',
  },
  {
    id: 'asean',
    name: 'ASEAN Lainnya (incl. Filipina)',
    flag: '🌏',
    type: 'surplus',
    balance: 13.02,
    ekspor: '21.244,8 jt',
    impor: '8.223,4 jt',
    balanceLabel: '+US$ 13,02 M',
    note: 'Rantai pasok regional ASEAN menopang perdagangan surplus.',
  },
  {
    id: 'india',
    name: 'India',
    flag: '🇮🇳',
    type: 'surplus',
    balance: 12.23,
    ekspor: '16.965,9 jt',
    impor: '4.732,4 jt',
    balanceLabel: '+US$ 12,23 M',
    note: 'Penborong komoditas: CPO, batu bara, dan besi & baja.',
  },
  {
    id: 'tiongkok',
    name: 'Tiongkok',
    flag: '🇨🇳',
    type: 'defisit',
    balance: -24.56,
    ekspor: '60.954,8 jt',
    impor: '85.516,7 jt',
    balanceLabel: '-US$ 24,56 M',
    note: 'Mitra terbesar sekaligus sumber defisit — didominasi bahan baku & barang modal.',
  },
  {
    id: 'australia',
    name: 'Australia',
    flag: '🇦🇺',
    type: 'defisit',
    balance: -5.93,
    ekspor: '3.035,3 jt',
    impor: '8.961,8 jt',
    balanceLabel: '-US$ 5,93 M',
    note: 'Impor utama: gandum, daging, dan komoditas tambang.',
  },
  {
    id: 'taiwan',
    name: 'Taiwan',
    flag: '🇹🇼',
    type: 'defisit',
    balance: -0.8,
    ekspor: '4.520,4 jt',
    impor: '5.317,9 jt',
    balanceLabel: '-US$ 0,80 M',
    note: 'Impor komponen elektronik & mesin industri.',
  },
];

export const COMMODITIES = {
  surplus: [
    { icon: 'flame', label: 'Batu Bara', desc: 'Penyumbang surplus utama — ekspor energi tertinggi' },
    { icon: 'droplet', label: 'CPO / Minyak Sawit', desc: 'Komoditas unggulan ke India & Asia' },
    { icon: 'layers', label: 'Besi & Baja', desc: 'Produk hilir industri manufaktur' },
  ],
  defisit: [
    { icon: 'fuel', label: 'Impor BBM', desc: 'Kebutuhan domestik & pendorong defisit migas' },
    { icon: 'oil', label: 'Impor Minyak Mentah', desc: 'Bahan baku kilang nasional' },
  ],
};

export const IMPORT_STRUCTURE = [
  { label: 'Bahan Baku / Penolong', value: 71.72, color: '#10B981' },
  { label: 'Barang Modal', value: 19.53, color: '#38BDF8' },
  { label: 'Barang Konsumsi', value: 8.75, color: '#F97316' },
];

export const MACRO_NODES = [
  {
    id: 'neraca',
    icon: 'scale',
    title: 'Neraca Perdagangan',
    mechanism:
      'Surplus US$ 12,26 M berarti devisa masuk melebihi devisa keluar. Ekspor menghasilkan penerimaan valuta asing yang melimpah ke pasar domestik.',
  },
  {
    id: 'kurs',
    icon: 'activity',
    title: 'Nilai Tukar Rupiah',
    mechanism:
      'Melimpahnya pasokan dolar mendorong Rupiah menguat (appresiasi) karena permintaan valas tercukupi — tekanan spekulatif mereda.',
  },
  {
    id: 'devisa',
    icon: 'landmark',
    title: 'Cadangan Devisa',
    mechanism:
      'Devisa berlebih diserap BI menjadi cadangan devisa, memperkuat buffer eksternal dan menjaga stabilitas makroekonomi.',
  },
];

export const STRATEGI = [
  {
    icon: 'factory',
    title: 'Percepat Hilirisasi Industri',
    desc: 'Turunkan ekspor barang mentah, tingkatkan ekspor produk olahan bernilai tambah tinggi — sebatangkara nikel & tambang.',
  },
  {
    icon: 'leaf',
    title: 'Transisi Energi via Biofuel',
    desc: 'Program B40/B50 menekan impor BBM yang menjadi penyebab utama defisit migas, sekaligus menyerap CPO domestik.',
  },
  {
    icon: 'globe',
    title: 'Diversifikasi Pasar Nontradisional',
    desc: 'Buka pasar baru di Afrika, Timur Tengah, & Amerika Latin untuk mengurangi ketergantungan pada satu mitra dagang.',
  },
];

export const QUIZ_1_ANSWER =
  'Daya beli konsumen AS jauh lebih tinggi, sehingga produk ekspor olahan Indonesia bernilai tambah terjual premium. Sementara itu, rasio impor dari AS relatif rendah dibanding nilai ekspornya — menghasilkan saldo positif tebal. Di India, ekspor didominasi komoditas mentah dengan margin tipis, meski volumenya besar.';

export const QUIZ_2_OPTIONS = [
  {
    id: 'A',
    text: 'Pasokan valuta asing (Dolar AS) masuk melimpah sehingga cadangan devisa meningkat dan Rupiah menguat.',
    correct: true,
  },
  {
    id: 'B',
    text: 'Bank Indonesia mencetak uang Rupiah lebih banyak untuk membiayai impor bahan baku olahan.',
    correct: false,
  },
  {
    id: 'C',
    text: 'Pemerintah menurunkan tarif bea ekspor agar harga barang di dalam negeri turun.',
    correct: false,
  },
];

export const QUIZ_2_EXPLANATION =
  'Surplus neraca perdagangan berarti devisa masuk > devisa keluar. Dolar yang melimpah diserap BI menjadi cadangan devisa — makin tebal buffer eksternal, makin stabil nilai tukar Rupiah.';
