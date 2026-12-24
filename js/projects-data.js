/* ============================================================
   PUSAT DATA PORTOFOLIO — edit file ini untuk menambah/mengubah
   proyek, pengalaman, organisasi, tautan Google Drive, tautan
   Google Sheets, serta foto dokumentasi TANPA perlu mengubah
   struktur HTML/CSS/JS.

   Catatan untuk melengkapi file/tautan nanti:
   - pdfSrc    : taruh PDF di folder assets/, lalu isi path-nya.
   - driveUrl  : isi URL Google Drive dokumen proyek (kosongkan '' jika belum ada).
   - sheetsUrl : isi URL Google Sheets (link /edit atau /view akan
                 otomatis diubah ke /preview saat dibuka di modal).
   - gallery   : daftar foto dokumentasi slider/carousel. Item bisa:
                 { src: 'assets/foto.webp', alt: 'Deskripsi foto' }
                 atau slot kosong sementara:
                 { placeholder: true, label: 'Foto 1 — Lengkapi nanti' }
   ============================================================ */

/* Peta ikon & label teknologi/tools (SVG inline ringan, tanpa CDN) */
var TOOL_ICONS = {
  figma: {
    label: 'Figma',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z"/><path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z"/><path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z"/><path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z"/><path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z"/></svg>'
  },
  premiere: {
    label: 'Adobe Premiere Pro',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 16V8h3a2.2 2.2 0 0 1 0 4.4H8"/><path d="M15 16v-4.2a1.8 1.8 0 0 1 2.2-1.8"/></svg>'
  },
  capcut: {
    label: 'CapCut Desktop',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7l16 10"/><path d="M20 7L4 17"/><circle cx="5.5" cy="6.5" r="2"/><circle cx="5.5" cy="17.5" r="2"/></svg>'
  },
  canva: {
    label: 'Canva',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M15.2 9.4A4.2 4.2 0 1 0 15.2 14.6"/></svg>'
  },
  unity: {
    label: 'Unity',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.5l8 4.6v9.8l-8 4.6-8-4.6V7.1l8-4.6z"/><path d="M12 12l8-4.9"/><path d="M12 12L4 7.1"/><path d="M12 12v9.5"/></svg>'
  },
  arduino: {
    label: 'Arduino Uno',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 8a4 4 0 0 0 0 8c2.8 0 4.2-4 4.5-4s1.7 4 4.5 4a4 4 0 0 0 0-8c-2.8 0-4.2 4-4.5 4S10.3 8 7.5 8z"/><path d="M6.5 12h2"/><path d="M15.5 12h2"/><path d="M16.5 11v2"/></svg>'
  },
  vr: {
    label: 'Virtual Reality (VR)',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="10" rx="3"/><path d="M8.5 17l2-3h3l2 3"/><circle cx="8" cy="12" r="1.5"/><circle cx="16" cy="12" r="1.5"/></svg>'
  },
  mobile: {
    label: 'Aplikasi Mobile & IoT',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10.5 18.5h3"/><path d="M9 8.5h6M9 11.5h4"/></svg>'
  },
  camera: {
    label: 'Sony A7III & Canon Series',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8a2 2 0 0 1 2-2h2.2l1.6-2h6.4l1.6 2H19a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8z"/><circle cx="12" cy="13" r="3.5"/></svg>'
  },
  drone: {
    label: 'DJI Mini 4 & Mini 5 Pro',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="18" r="2.5"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M7.8 7.8l1.7 1.7M16.2 7.8l-1.7 1.7M7.8 16.2l1.7-1.7M16.2 16.2l-1.7-1.7"/></svg>'
  },
  gimbal: {
    label: 'Gimbal & Pencahayaan Dasar',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v5"/><rect x="8" y="8" width="8" height="5" rx="1.5"/><path d="M12 13v8"/><path d="M9 21h6"/><path d="M5 10.5H8M16 10.5h3"/></svg>'
  },
  mic: {
    label: 'Audio & Produksi Podcast',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0"/><path d="M12 17.5V21"/><path d="M8.5 21h7"/></svg>'
  },
  illustration: {
    label: 'Ilustrasi 2D & Motion',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>'
  },
  editorial: {
    label: 'Layout & Editorial Media Cetak',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h6v18H6a2 2 0 0 1-2-2V5z"/><path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6V3z"/><path d="M7 8h2M15 8h2M15 12h2"/></svg>'
  },
  sheets: {
    label: 'Google Sheets',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16M4 14h16M10 9v12"/></svg>'
  },
  docs: {
    label: 'Penulisan & Scriptwriting',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>'
  },
  office: {
    label: 'Microsoft Office',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6.5L13 3l7 2v14l-7 2-9-3.5 9 1.5V6.5L4 9v-2.5z"/></svg>'
  },
  social: {
    label: 'Instagram & TikTok',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor"/></svg>'
  },
  analytics: {
    label: 'EPIC Model & Riset Data',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><rect x="7" y="11" width="3" height="6" rx="0.5"/><rect x="12" y="7" width="3" height="10" rx="0.5"/><rect x="17" y="13" width="3" height="4" rx="0.5"/></svg>'
  }
};

/* Helper membuat slot foto placeholder untuk slider dokumentasi */
function emptyGallery(count, prefix){
  var list = [];
  for(var i = 1; i <= count; i++){
    list.push({ placeholder: true, label: (prefix || 'Dokumentasi') + ' #' + i + ' — lengkapi nanti' });
  }
  return list;
}

/* ============================================================
   PROYEK & PORTOFOLIO (tampil sebagai daftar kartu memanjang)
   ============================================================ */
var PROJECTS = [
  {
    id: 'pbl-2-uiux',
    category: 'Project Based Learning',
    tag: 'Semester 2',
    title: 'Desain UI/UX — Website Pembayaran Sampah',
    meta: 'PBL · Semester 2 · UI/UX Design',
    desc: 'Merancang desain antarmuka (UI/UX) untuk website pembayaran sampah sebagai proyek Project Based Learning Semester 2.',
    role: 'Peran spesifik: [Lengkapi rincian peran & kontribusi Anda pada proyek UI/UX ini].',
    outcome: 'Prototipe desain antarmuka website pembayaran sampah yang dipresentasikan pada PBL Semester 2.',
    tools: ['figma', 'canva', 'docs'],
    youtubeUrl: 'https://www.youtube.com/watch?v=YRpkNLlsItI',
    youtubeId: 'YRpkNLlsItI',
    youtubeStart: 0,
    driveUrl: '', // Lengkapi tautan Google Drive dokumen proyek
    pdfSrc: '',
    gallery: emptyGallery(3, 'Foto UI/UX')
  },
  {
    id: 'pbl-3-aljabbar',
    category: 'Project Based Learning',
    tag: 'Semester 3',
    title: 'Video Pembelajaran Bahasa Inggris — Sekolah Al Jabbar',
    meta: 'PBL · Semester 3 · Live Action & Ilustrasi 2D',
    desc: 'Memproduksi video pembelajaran bahasa Inggris untuk Sekolah Al Jabbar, Kota Batam, menggunakan teknik live action dan ilustrasi 2D.',
    role: 'Terlibat dalam produksi video live action dan penggabungan elemen ilustrasi 2D. [Tambahkan detail peran spesifik jika diperlukan].',
    outcome: 'Video pembelajaran bahasa Inggris interaktif untuk siswa Sekolah Al Jabbar, Kota Batam.',
    tools: ['camera', 'illustration', 'premiere', 'docs'],
    youtubeUrl: 'https://youtu.be/KyYY96aPuGI',
    youtubeId: 'KyYY96aPuGI',
    youtubeStart: 0,
    driveUrl: '', // Lengkapi tautan Google Drive dokumen proyek
    pdfSrc: '',
    gallery: emptyGallery(3, 'BTS Syuting')
  },
  {
    id: 'pbl-3-podcast',
    category: 'Project Based Learning',
    tag: 'Semester 3',
    title: 'Podcast Kampus (Host)',
    meta: 'PBL · Semester 3 · Media Digital',
    desc: 'Memproduksi media digital podcast sebagai proyek Project Based Learning Semester 3.',
    role: 'Berperan sebagai host podcast yang memandu jalannya diskusi serta terlibat dalam produksi media digital.',
    outcome: 'Episode podcast kampus yang dipublikasikan melalui kanal YouTube.',
    tools: ['mic', 'camera', 'docs', 'premiere'],
    youtubeUrl: 'https://www.youtube.com/watch?v=WfuE1HuAtx0&t=837s',
    youtubeId: 'WfuE1HuAtx0',
    youtubeStart: 837,
    driveUrl: '', // Lengkapi tautan Google Drive dokumen proyek
    pdfSrc: '',
    gallery: emptyGallery(3, 'Foto Podcast')
  },
  {
    id: 'pbl-4-baterai',
    category: 'Project Based Learning',
    tag: 'Semester 4',
    title: 'Aplikasi Mobile Pengukuran Baterai',
    meta: 'PBL · Semester 4 · IoT & Arduino Uno',
    desc: 'Mengembangkan aplikasi mobile untuk pengukuran baterai berbasis IoT menggunakan Arduino Uno.',
    role: 'Peran spesifik: [Lengkapi rincian peran & kontribusi Anda pada pengembangan aplikasi/IoT ini].',
    outcome: 'Aplikasi mobile terintegrasi Arduino Uno untuk pemantauan dan pengukuran baterai.',
    tools: ['mobile', 'arduino', 'docs'],
    youtubeUrl: 'https://www.youtube.com/watch?v=CD-qaXOuZJE',
    youtubeId: 'CD-qaXOuZJE',
    youtubeStart: 0,
    driveUrl: '', // Lengkapi tautan Google Drive dokumen proyek
    pdfSrc: '',
    gallery: emptyGallery(3, 'Foto Prototipe')
  },
  {
    id: 'pbl-5-game',
    category: 'Project Based Learning',
    tag: 'Semester 5',
    title: 'Game PC & Controller Custom',
    meta: 'PBL · Semester 5 · Unity & Arduino Uno',
    desc: 'Mengembangkan game berbasis PC beserta perangkat controller (joystick) khusus menggunakan Unity dan Arduino Uno.',
    role: 'Peran spesifik: [Lengkapi rincian peran & kontribusi Anda pada game/controller ini].',
    outcome: 'Game PC yang dapat dimainkan menggunakan controller (joystick) kustom berbasis Arduino Uno.',
    tools: ['unity', 'arduino', 'docs'],
    youtubeUrl: 'https://youtu.be/hZGrRYrzjdk',
    youtubeId: 'hZGrRYrzjdk',
    youtubeStart: 0,
    driveUrl: '', // Lengkapi tautan Google Drive dokumen proyek
    pdfSrc: '',
    gallery: emptyGallery(3, 'Foto Game/Joystick')
  },
  {
    id: 'pbl-6-vr',
    category: 'Project Based Learning',
    tag: 'Semester 6',
    title: 'Mahakarya VR Game',
    meta: 'PBL · Semester 6 · Juara 1 International PBL Expo 2025',
    desc: 'Pengembangan game berbasis Virtual Reality (VR) sebagai proyek unggulan Project Based Learning Semester 6.',
    role: 'Turut mengembangkan Mahakarya VR Game. [Tambahkan pembagian peran spesifik Anda jika diperlukan].',
    outcome: 'Juara 1 pada Kategori Web and Mobile Application, International PBL Expo 2025.',
    tools: ['unity', 'vr', 'docs'],
    youtubeUrl: 'https://www.youtube.com/watch?v=gHbNmALSW60',
    youtubeId: 'gHbNmALSW60',
    youtubeStart: 0,
    driveUrl: '', // Lengkapi tautan Google Drive dokumen proyek
    pdfSrc: '',
    gallery: [
      { src: 'assets/sertifikat-pbl-expo-2025.webp', alt: 'Sertifikat Juara 1 International PBL Expo 2025' },
      { placeholder: true, label: 'Foto Demo VR #1 — lengkapi nanti' },
      { placeholder: true, label: 'Foto Expo #2 — lengkapi nanti' }
    ]
  },
  {
    id: 'magang-bts-testimoni',
    category: 'Proyek Magang',
    tag: 'Magang · Sem 7',
    title: 'Video BTS — Testimoni Klien',
    meta: 'Magang · Semester 7 · Luwis Photo Studio · 5,1 rb+ tayangan',
    desc: 'Video behind the scenes dengan format testimoni natural dari klien selama program magang di Luwis Photo Studio.',
    role: 'Content Creator & Videographer: merencanakan konsep, pengambilan gambar, penyuntingan, hingga publikasi media sosial.',
    outcome: 'Meraih 5,1 rb+ tayangan di Instagram Reels (@luwisphotostudio / dokumentasi klien).',
    tools: ['camera', 'gimbal', 'capcut', 'social'],
    youtubeUrl: '',
    externalUrl: 'https://www.instagram.com/reel/DVnHFQWCAA7/',
    externalLabel: 'Lihat di Instagram',
    driveUrl: '',
    pdfSrc: '',
    coverImage: 'assets/video-bts-testimoni.webp',
    coverAlt: 'Thumbnail Video BTS Testimoni Klien — Luwis Photo Studio',
    isPortrait: true,
    gallery: [
      { src: 'assets/video-bts-testimoni.webp', alt: 'Thumbnail Video BTS Testimoni Klien' },
      { placeholder: true, label: 'BTS Produksi #1 — lengkapi nanti' },
      { placeholder: true, label: 'BTS Produksi #2 — lengkapi nanti' }
    ]
  },
  {
    id: 'magang-bts-narasi',
    category: 'Proyek Magang',
    tag: 'Magang · Sem 7',
    title: 'Video BTS — Narasi Fotografer',
    meta: 'Magang · Semester 7 · Luwis Photo Studio · 11,1 rb+ tayangan',
    desc: 'Video behind the scenes dengan format narasi langsung dari sudut pandang fotografer di Luwis Photo Studio.',
    role: 'Content Creator & Videographer: perencanaan alur narasi, perekaman ground/lighting, editing, dan publikasi.',
    outcome: 'Meraih 11,1 rb+ tayangan di Instagram Reels.',
    tools: ['camera', 'gimbal', 'capcut', 'social'],
    youtubeUrl: '',
    externalUrl: 'https://www.instagram.com/reel/DVSfMW3CGDe/',
    externalLabel: 'Lihat di Instagram',
    driveUrl: '',
    pdfSrc: '',
    coverImage: 'assets/video-bts-narasi-fg.webp',
    coverAlt: 'Thumbnail Video BTS Narasi Fotografer — Luwis Photo Studio',
    isPortrait: true,
    gallery: [
      { src: 'assets/video-bts-narasi-fg.webp', alt: 'Thumbnail Video BTS Narasi Fotografer' },
      { placeholder: true, label: 'BTS Produksi #1 — lengkapi nanti' },
      { placeholder: true, label: 'BTS Produksi #2 — lengkapi nanti' }
    ]
  },
  {
    id: 'magang-bts-cinematic',
    category: 'Proyek Magang',
    tag: 'Magang · Sem 7',
    title: 'Video BTS — Cinematic',
    meta: 'Magang · Semester 7 · Luwis Photo Studio · 4,8 rb+ tayangan',
    desc: 'Video behind the scenes dengan pendekatan visual sinematik yang diproduksi selama magang di Luwis Photo Studio.',
    role: 'Content Creator & Videographer: pengambilan shot sinematik dengan kamera & gimbal, penyuntingan irama musik, dan publikasi.',
    outcome: 'Meraih 4,8 rb+ tayangan di Instagram Reels.',
    tools: ['camera', 'gimbal', 'premiere', 'capcut', 'social'],
    youtubeUrl: '',
    externalUrl: 'https://www.instagram.com/reel/DVILYiECA7L/',
    externalLabel: 'Lihat di Instagram',
    driveUrl: '',
    pdfSrc: '',
    coverImage: 'assets/video-bts-musik.webp',
    coverAlt: 'Thumbnail Video BTS Cinematic — Luwis Photo Studio',
    isPortrait: true,
    gallery: [
      { src: 'assets/video-bts-musik.webp', alt: 'Thumbnail Video BTS Cinematic' },
      { placeholder: true, label: 'BTS Produksi #1 — lengkapi nanti' },
      { placeholder: true, label: 'BTS Produksi #2 — lengkapi nanti' }
    ]
  },
  {
    id: 'magang-side-konten',
    category: 'Proyek Magang',
    tag: 'Magang · Sem 7',
    title: 'Video Side Konten Studio — "Ketika Fotografer Belibet"',
    meta: 'Magang · Semester 7 · Luwis Photo Studio · 401 rb+ tayangan',
    desc: 'Konten pendukung hiburan di balik layar studio yang berhasil menjangkau audiens luas di media sosial.',
    role: 'Content Creator & Videographer: produksi, kurasi momen, penyuntingan cepat untuk format Reels, dan publikasi.',
    outcome: 'Meraih 401 rb+ tayangan selama program magang di Luwis Photo Studio.',
    tools: ['camera', 'capcut', 'social'],
    youtubeUrl: '',
    externalUrl: 'https://www.instagram.com/reel/DUms2ciiO4E/',
    externalLabel: 'Lihat di Instagram',
    driveUrl: '',
    pdfSrc: '',
    coverImage: 'assets/video-content-studio.webp',
    coverAlt: 'Thumbnail Video Side Konten Studio — Luwis Photo Studio',
    isPortrait: true,
    gallery: [
      { src: 'assets/video-content-studio.webp', alt: 'Thumbnail Video Side Konten Studio' },
      { placeholder: true, label: 'Tangkapan Insight #1 — lengkapi nanti' },
      { placeholder: true, label: 'BTS Produksi #2 — lengkapi nanti' }
    ]
  },
  {
    id: 'buletin-edisi-9',
    category: 'Media Cetak',
    tag: 'Buletin · PDF Lokal',
    title: 'Buletin Lensa Paradigma — Edisi 9',
    meta: 'Buletin Kampus · Paradigma Student Press · PDF Lokal',
    desc: 'Edisi 9 buletin kampus Paradigma Student Press yang dapat langsung dibaca melalui penampil PDF terintegrasi.',
    role: 'Diterbitkan atas kontribusi dan arahan selama bertugas di Paradigma Student Press (Editor in Chief 2024–2025).',
    outcome: 'Arsip publikasi PDF lokal (Lensa Paradigma Edisi IX.pdf) siap baca & unduh.',
    tools: ['editorial', 'canva', 'docs'],
    youtubeUrl: '',
    driveUrl: '',
    pdfSrc: 'assets/Lensa Paradigma Edisi IX.pdf',
    pdfLabel: 'Baca PDF (Edisi 9)',
    coverKicker: 'PDF Lokal · Edisi 9',
    coverSub: 'Lensa Paradigma Edisi IX',
    gallery: emptyGallery(3, 'Cuplikan Edisi 9')
  },
  {
    id: 'buletin-edisi-10',
    category: 'Media Cetak',
    tag: 'Buletin · PDF Lokal',
    title: 'Buletin Lensa Paradigma — Edisi 10',
    meta: 'Buletin Kampus · Paradigma Student Press · PDF Lokal',
    desc: 'Edisi 10 buletin kampus Paradigma Student Press yang dapat langsung dibaca melalui penampil PDF terintegrasi.',
    role: 'Diterbitkan atas kontribusi dan arahan sebagai Pemimpin Redaksi di Paradigma Student Press.',
    outcome: 'Arsip publikasi PDF lokal (Lensa Paradigma Edisi X_compressed.pdf) siap baca & unduh.',
    tools: ['editorial', 'canva', 'docs'],
    youtubeUrl: '',
    driveUrl: '',
    pdfSrc: 'assets/Lensa Paradigma Edisi X_compressed.pdf',
    pdfLabel: 'Baca PDF (Edisi 10)',
    coverKicker: 'PDF Lokal · Edisi 10',
    coverSub: 'Lensa Paradigma Edisi X',
    gallery: emptyGallery(3, 'Cuplikan Edisi 10')
  },
  {
    id: 'buletin-edisi-11',
    category: 'Media Cetak',
    tag: 'Buletin · PDF Lokal',
    title: 'Buletin Paradigma — Edisi 11',
    meta: 'Buletin Kampus · Paradigma Student Press · PDF Lokal',
    desc: 'Edisi 11 buletin kampus Paradigma Student Press yang dapat langsung dibaca melalui penampil PDF terintegrasi.',
    role: 'Diterbitkan atas kontribusi dan arahan sebagai Pemimpin Redaksi di Paradigma Student Press.',
    outcome: 'Arsip publikasi PDF lokal (BULETIN EDISI XI_compressed.pdf) siap baca & unduh.',
    tools: ['editorial', 'canva', 'docs'],
    youtubeUrl: '',
    driveUrl: '',
    pdfSrc: 'assets/BULETIN EDISI XI_compressed.pdf',
    pdfLabel: 'Baca PDF (Edisi 11)',
    coverKicker: 'PDF Lokal · Edisi 11',
    coverSub: 'Buletin Edisi XI',
    gallery: emptyGallery(3, 'Cuplikan Edisi 11')
  },
  {
    id: 'buletin-edisi-14',
    category: 'Media Cetak',
    tag: 'Buletin · Lengkapi PDF',
    title: 'Buletin Paradigma — Edisi 14',
    meta: 'Buletin Kampus · Paradigma Student Press · Menunggu file PDF lokal',
    desc: 'Edisi 14 buletin kampus Paradigma Student Press (koreksi dari penomoran sebelumnya).',
    role: 'Diterbitkan atas kontribusi dan arahan selama aktif di Paradigma Student Press.',
    outcome: 'Slot file PDF lokal Edisi 14 — silakan unggah file ke assets/ lalu isi pdfSrc pada js/projects-data.js.',
    tools: ['editorial', 'canva', 'docs'],
    youtubeUrl: '',
    driveUrl: '',
    pdfSrc: '', // Tambahkan path PDF Edisi 14 di assets/ nanti
    pdfPending: true,
    coverKicker: 'Edisi 14 · PDF Belum Ada',
    coverSub: 'Lengkapi file PDF di assets/',
    gallery: emptyGallery(3, 'Cuplikan Edisi 14')
  },
  {
    id: 'podcast-siniar-1',
    category: 'Media Digital',
    tag: 'Podcast',
    title: 'Siniar Paradigma — Episode 1',
    meta: 'Host & Pengarah Produksi · Paradigma Student Press 2024/2025',
    desc: 'Episode siniar (podcast) yang diproduksi selama menjabat sebagai Pimpinan Redaksi di Paradigma Student Press.',
    role: 'Berperan sebagai host merangkap pengarah produksi.',
    outcome: 'Episode perdana siniar organisasi yang tayang di YouTube.',
    tools: ['mic', 'camera', 'docs', 'premiere'],
    youtubeUrl: 'https://www.youtube.com/watch?v=BV8AfVBfMJY&t=3080s',
    youtubeId: 'BV8AfVBfMJY',
    youtubeStart: 3080,
    driveUrl: '',
    pdfSrc: '',
    gallery: emptyGallery(3, 'Foto Siniar Ep 1')
  },
  {
    id: 'podcast-siniar-2',
    category: 'Media Digital',
    tag: 'Podcast',
    title: 'Siniar Paradigma — Episode 2',
    meta: 'Pengarah Produksi Utama · Paradigma Student Press 2024/2025',
    desc: 'Episode kedua siniar (podcast) yang diproduksi selama menjabat sebagai Pimpinan Redaksi di Paradigma Student Press.',
    role: 'Berperan sebagai pengarah produksi utama.',
    outcome: 'Produksi dan publikasi episode kedua Siniar Paradigma di YouTube.',
    tools: ['mic', 'camera', 'docs', 'premiere'],
    youtubeUrl: 'https://www.youtube.com/watch?v=MoqlP0yTdHE&t=12s',
    youtubeId: 'MoqlP0yTdHE',
    youtubeStart: 12,
    driveUrl: '',
    pdfSrc: '',
    gallery: emptyGallery(3, 'Foto Siniar Ep 2')
  },
  {
    id: 'pengabdian-ngenang-2023',
    category: 'Pengabdian Masyarakat',
    tag: 'Pengabdian · 2023',
    title: 'Pengabdian Masyarakat — Pulau Ngenang',
    meta: 'Paradigma Student Press · Pulau Ngenang · 2023',
    desc: 'Kegiatan pengabdian organisasi mahasiswa yang dilaksanakan di Pulau Ngenang bersama Paradigma Student Press.',
    role: 'Peran & kontribusi spesifik: [Lengkapi rincian peran Anda pada kegiatan pengabdian Pulau Ngenang 2023].',
    outcome: 'Terlaksananya program pengabdian masyarakat dan dokumentasi organisasi. [Tambahkan ringkasan dampak jika diperlukan].',
    tools: ['camera', 'capcut', 'docs', 'canva'],
    youtubeUrl: '', // Lengkapi tautan video YouTube dokumentasi
    youtubeId: '',
    youtubePending: true,
    driveUrl: '', // Lengkapi tautan Google Drive dokumentasi/laporan
    pdfSrc: '',
    coverKicker: 'Pengabdian · 2023',
    coverSub: 'Slot Video YouTube — lengkapi nanti',
    gallery: emptyGallery(4, 'Foto Ngenang')
  },
  {
    id: 'pengabdian-galang-2024',
    category: 'Pengabdian Masyarakat',
    tag: 'Pengabdian · 2024',
    title: 'Pengabdian Masyarakat — Kampung Galang Baru',
    meta: 'Paradigma Student Press · Kampung Galang Baru · 2024',
    desc: 'Kegiatan pengabdian organisasi mahasiswa yang dilaksanakan di Kampung Galang Baru bersama Paradigma Student Press.',
    role: 'Peran & kontribusi spesifik: [Lengkapi rincian peran Anda pada kegiatan pengabdian Kampung Galang Baru 2024].',
    outcome: 'Terlaksananya program pengabdian masyarakat dan dokumentasi organisasi. [Tambahkan ringkasan dampak jika diperlukan].',
    tools: ['camera', 'capcut', 'docs', 'canva'],
    youtubeUrl: '', // Lengkapi tautan video YouTube dokumentasi
    youtubeId: '',
    youtubePending: true,
    driveUrl: '', // Lengkapi tautan Google Drive dokumentasi/laporan
    pdfSrc: '',
    coverKicker: 'Pengabdian · 2024',
    coverSub: 'Slot Video YouTube — lengkapi nanti',
    gallery: emptyGallery(4, 'Foto Galang Baru')
  },
  {
    id: 'tugas-akhir-bts',
    category: 'Tugas Akhir',
    tag: 'Tugas Akhir · Sem 8',
    title: 'Analisis Efektivitas Konten Behind the Scenes sebagai Strategi Branding pada Luwis Photo Studio',
    meta: 'Politeknik Negeri Batam · Metode Campuran (EPIC Model)',
    desc: 'Penelitian metode campuran (observasi digital, kuesioner EPIC Model, dan wawancara semi-terstruktur) mengenai efektivitas konten behind the scenes (BTS) di TikTok dan Instagram sebagai strategi branding digital Luwis Photo Studio.',
    role: 'Penulis & peneliti utama Tugas Akhir Program Studi Teknologi Rekayasa Multimedia, Politeknik Negeri Batam.',
    outcome: 'Skor komposit EPIC Model sebesar 4,381 (kategori Sangat Efektif), dengan dimensi Communication meraih skor tertinggi.',
    tools: ['analytics', 'social', 'docs', 'office'],
    youtubeUrl: '',
    driveUrl: '',
    pdfSrc: 'assets/tugas-akhir.pdf',
    pdfLabel: 'Baca PDF Tugas Akhir',
    coverKicker: 'Karya Ilmiah · PDF Lokal',
    coverSub: 'Skor EPIC Model: 4,381',
    gallery: emptyGallery(3, 'Dokumentasi Riset')
  }
];

/* ============================================================
   PENGALAMAN PROFESIONAL (timeline accordion kaya fitur)
   ============================================================ */
var EXPERIENCES_DATA = [
  {
    id: 'exp-freelance-luwis',
    date: 'Agu 2026 — Sekarang',
    role: 'Freelance — Content Creator & Videographer',
    roleNote: '',
    org: 'Luwis Photo Studio · Batam, Indonesia',
    contributions: [
      'Managed comprehensive social media content strategies, encompassing planning, editing, and direct publication.',
      'Operated multimedia production equipment, integrating ground videography (Sony A7III, Canon series, gimbals, basic lighting) with aerial capture (DJI Mini 4 and Mini 5 Pro).'
    ],
    outcome: 'Menjaga konsistensi produksi konten visual darat (ground) dan udara (aerial) untuk kebutuhan media sosial studio. [Tambahkan metrik tambahan bila ada].',
    tools: ['camera', 'drone', 'gimbal', 'premiere', 'capcut', 'social'],
    softSkills: ['Communication', 'Adaptability', 'Problem Solving'],
    hardSkills: ['Videography', 'Aerial Drone Capture', 'Digital Marketing', 'CapCut Desktop', 'Basic Adobe Premiere'],
    sheets: null,
    gallery: emptyGallery(4, 'Dokumentasi Freelance')
  },
  {
    id: 'exp-intern-luwis',
    date: 'Mei 2025 — Apr 2026',
    role: 'Content Creator, Videographer & Asisten Admin Frontdesk',
    roleNote: '(Internship)',
    org: 'Luwis Photo Studio · Batam, Indonesia',
    contributions: [
      'Responsible for planning content strategies, executing, editing, and publishing on social media.',
      'Assisted front desk services by providing information, recommendations, and post-shoot technical explanations to clients.'
    ],
    outcome: 'Memproduksi rangkaian konten BTS dan side konten studio (capaian hingga 401 rb+ tayangan pada salah satu video Reels) serta menjadi bahan riset Tugas Akhir.',
    tools: ['camera', 'gimbal', 'capcut', 'canva', 'social', 'sheets', 'office'],
    softSkills: ['Communication', 'Public Speaking', 'Problem Solving', 'Teamwork'],
    hardSkills: ['Content Planning', 'Videography', 'CapCut Desktop', 'Digital Marketing', 'Frontdesk Service'],
    sheets: {
      title: 'Jadwal Riset Konten & Tinjauan Performa Akun — Luwis Photo Studio',
      meta: 'Google Sheets · Program Magang Mei 2025 – Apr 2026',
      desc: 'Lembar kerja online untuk pencatatan jadwal riset konten, alur publikasi, dan evaluasi performa akun media sosial Luwis Photo Studio.',
      url: '' // Lengkapi URL Google Sheets Luwis Photo Studio (format /edit atau /view)
    },
    gallery: [
      { src: 'assets/video-bts-testimoni.webp', alt: 'Video BTS Testimoni Klien — Luwis Photo Studio' },
      { src: 'assets/video-bts-narasi-fg.webp', alt: 'Video BTS Narasi Fotografer — Luwis Photo Studio' },
      { src: 'assets/video-bts-musik.webp', alt: 'Video BTS Cinematic — Luwis Photo Studio' },
      { src: 'assets/video-content-studio.webp', alt: 'Video Side Konten Studio — Luwis Photo Studio' }
    ]
  },
  {
    id: 'exp-instructor-mtsn1',
    date: 'Jul 2022 — Jun 2024',
    role: 'Extracurricular Scientific Writing Instructor',
    roleNote: '',
    org: 'MTs Negeri 1 Batam · Batam, Indonesia',
    contributions: [
      'Mentored all students involved in extracurricular scientific writing activities.',
      'Provided guidance during both regular instructional sessions and competition readiness.'
    ],
    outcome: 'Pendampingan berkelanjutan selama dua tahun ajaran bagi siswa peserta ekstrakurikuler karya tulis ilmiah. [Tambahkan daftar capaian lomba siswa bila ada].',
    tools: ['docs', 'office', 'canva'],
    softSkills: ['Public Speaking', 'Communication', 'Critical Thinking', 'Organizational Skills'],
    hardSkills: ['Writing and Editorial', 'Research Mentoring', 'Microsoft Office'],
    sheets: null,
    gallery: emptyGallery(3, 'Dokumentasi Mengajar')
  }
];

/* ============================================================
   ORGANISASI DAN KEPEMIMPINAN (PDF lokal + Google Sheets)
   ============================================================ */
var ORGANIZATIONS_DATA = [
  {
    id: 'org-dubas',
    date: 'Nov 2024 — Nov 2026',
    role: 'Public Relations Officer',
    org: 'Language Ambassador Association of Riau Islands Province',
    contributions: [
      'Responsible for the design, publication, and media communication of the Duta Bahasa Association of Riau Islands Province.'
    ],
    outcome: 'Mendukung kelancaran komunikasi publik, materi desain, dan publikasi digital organisasi tingkat provinsi.',
    tools: ['canva', 'social', 'docs'],
    softSkills: ['Communication', 'Public Speaking', 'Teamwork'],
    hardSkills: ['Canva Editing', 'Public Relations', 'Digital Marketing'],
    certificate: null,
    bulletins: [],
    sheets: null,
    gallery: emptyGallery(3, 'Dokumentasi Duta Bahasa')
  },
  {
    id: 'org-paradigma',
    date: 'Feb 2023 — Feb 2026',
    role: 'Paradigma Student Press Organization',
    org: 'Politeknik Negeri Batam',
    contributions: [
      '<strong>Organizational Advisor</strong> (Feb 2025 – Feb 2026) — Provided strategic guidance, performance evaluation, and executive mentorship to the management board.',
      '<strong>Editor in Chief / Pimred</strong> (Feb 2024 – Feb 2025) — Directed end-to-end editorial operations encompassing reporting, editing, and digital content broadcasting.',
      '<strong>News Reporter</strong> (Feb 2023 – Feb 2024) — Executed campus journalism responsibilities, including field reporting, article writing, and conducting formal interviews.'
    ],
    outcome: 'Menerbitkan buletin kampus (Edisi 9, 10, 11, dan 14), memproduksi Siniar Paradigma (Episode 1 & 2), serta menjalankan pengabdian masyarakat Pulau Ngenang (2023) dan Kampung Galang Baru (2024).',
    tools: ['editorial', 'canva', 'docs', 'sheets', 'camera', 'mic', 'capcut'],
    softSkills: ['Organizational Skills', 'Public Speaking', 'Critical Thinking', 'Teamwork', 'Problem Solving'],
    hardSkills: ['Writing and Editorial', 'Project Management', 'Scriptwriting', 'Photography', 'Canva Editing'],
    certificate: {
      title: 'Sertifikat Pimpinan Redaksi — Paradigma Student Press',
      meta: 'Politeknik Negeri Batam · 2024',
      desc: 'Sertifikat kepemimpinan sebagai Pimpinan Redaksi (Editor in Chief) di Paradigma Student Press Organization, Politeknik Negeri Batam.',
      src: 'assets/sertifikat-lpm-pimred-2024.webp',
      alt: 'Sertifikat Pimpinan Redaksi Paradigma Student Press 2024'
    },
    bulletins: [
      { title: 'Buletin Lensa Paradigma — Edisi 9', pdfSrc: 'assets/Lensa Paradigma Edisi IX.pdf', pending: false },
      { title: 'Buletin Lensa Paradigma — Edisi 10', pdfSrc: 'assets/Lensa Paradigma Edisi X_compressed.pdf', pending: false },
      { title: 'Buletin Paradigma — Edisi 11', pdfSrc: 'assets/BULETIN EDISI XI_compressed.pdf', pending: false },
      { title: 'Buletin Paradigma — Edisi 14', pdfSrc: '', pending: true }
    ],
    sheets: {
      title: 'Manajemen Konten & Jadwal Redaksi — Paradigma Student Press (Pimred)',
      meta: 'Google Sheets · Jadwal Riset Konten & Evaluasi Performa',
      desc: 'Lembar kerja online untuk manajemen konten organisasi, jadwal liputan/redaksi, serta tinjauan performa publikasi selama periode kepemimpinan Pemimpin Redaksi.',
      url: '' // Lengkapi URL Google Sheets manajemen konten Paradigma
    },
    gallery: [
      { src: 'assets/sertifikat-lpm-pimred-2024.webp', alt: 'Sertifikat Pimpinan Redaksi Paradigma Student Press 2024' },
      { placeholder: true, label: 'Rapat Redaksi #1 — lengkapi nanti' },
      { placeholder: true, label: 'Liputan Lapangan #2 — lengkapi nanti' },
      { placeholder: true, label: 'Kegiatan Organisasi #3 — lengkapi nanti' }
    ]
  }
];

/* ============================================================
   METADATA KATEGORI PROYEK (pengelompokan berbaris)
   ============================================================ */
var PROJECT_CATEGORY_META = [
  {
    key: 'Project Based Learning',
    title: 'Project Based Learning',
    desc: 'Proyek akademik terapan lintas semester: UI/UX, video pembelajaran, podcast, IoT, game PC, hingga VR.'
  },
  {
    key: 'Proyek Magang',
    title: 'Proyek Magang',
    desc: 'Produksi video pendek BTS & side konten Reels selama program magang di Luwis Photo Studio.'
  },
  {
    key: 'Media Cetak',
    title: 'Media Cetak',
    desc: 'Arsip buletin kampus Paradigma Student Press dalam format PDF lokal siap baca dan unduh.'
  },
  {
    key: 'Media Digital',
    title: 'Media Digital',
    desc: 'Produksi episode siniar (podcast) organisasi yang tayang di kanal YouTube.'
  },
  {
    key: 'Pengabdian Masyarakat',
    title: 'Pengabdian Masyarakat',
    desc: 'Program sosial dan dokumentasi pengabdian mahasiswa bersama Paradigma Student Press.'
  },
  {
    key: 'Tugas Akhir',
    title: 'Tugas Akhir',
    desc: 'Karya ilmiah metode campuran (EPIC Model) — dokumen PDF lokal siap baca di penampil terintegrasi.'
  }
];

/* ============================================================
   KEAHLIAN DAN KOMPETENSI (interaktif & terhubung ke bukti nyata)
   targetType: 'project' | 'experience' | 'organization'
   targetId  : ID item di PROJECTS / EXPERIENCES_DATA / ORGANIZATIONS_DATA
   ============================================================ */
var SKILLS_DATA = {
  soft: [
    {
      id: 'public-speaking',
      name: 'Public Speaking',
      featured: true,
      level: 'Utama',
      summary: 'Terbiasa berbicara di depan forum, memandu wawancara dan diskusi siniar, menyampaikan presentasi akademik, serta menjelaskan materi kepada audiens beragam.',
      source: 'Organisasi (Paradigma Student Press & Duta Bahasa Kepri), peran Host Podcast, pelayanan frontdesk magang, dan aktivitas mengajar ekstrakurikuler.',
      evidence: [
        { type: 'project', id: 'pbl-3-podcast', label: 'Podcast Kampus (Host)', role: 'PBL · Semester 3' },
        { type: 'project', id: 'podcast-siniar-1', label: 'Siniar Paradigma — Episode 1', role: 'Host & Pengarah Produksi' },
        { type: 'experience', id: 'exp-instructor-mtsn1', label: 'Instruktur Karya Tulis Ilmiah — MTsN 1 Batam', role: 'Pengalaman Profesional' },
        { type: 'organization', id: 'org-dubas', label: 'Public Relations Officer — Duta Bahasa Kepri', role: 'Organisasi' }
      ]
    },
    {
      id: 'communication',
      name: 'Communication',
      featured: true,
      level: 'Utama',
      summary: 'Mampu menyampaikan informasi secara jelas dan persuasif, baik lisan maupun tulisan, untuk koordinasi tim kreatif, layanan klien, hingga komunikasi publik.',
      source: 'Pelayanan frontdesk klien di Luwis Photo Studio, komunikasi publik Duta Bahasa Kepri, serta peliputan jurnalistik kampus.',
      evidence: [
        { type: 'experience', id: 'exp-intern-luwis', label: 'Content Creator & Asisten Frontdesk — Luwis Photo Studio', role: 'Magang · Mei 2025 – Apr 2026' },
        { type: 'experience', id: 'exp-freelance-luwis', label: 'Freelance Content Creator & Videographer', role: 'Luwis Photo Studio' },
        { type: 'organization', id: 'org-dubas', label: 'Public Relations Officer — Duta Bahasa Kepri', role: 'Organisasi' },
        { type: 'experience', id: 'exp-instructor-mtsn1', label: 'Instruktur Karya Tulis Ilmiah — MTsN 1 Batam', role: 'Pengalaman Profesional' }
      ]
    },
    {
      id: 'organizational-skills',
      name: 'Organizational Skills',
      featured: true,
      level: 'Utama',
      summary: 'Berpengalaman mengelola alur kerja organisasi, membagi peran tim, menyusun jadwal produksi, dan mengawal evaluasi kinerja lintas divisi.',
      source: 'Perjalanan tiga tahun di Paradigma Student Press (Reporter → Pemimpin Redaksi → Pembina Organisasi) serta pelaksanaan program pengabdian masyarakat.',
      evidence: [
        { type: 'organization', id: 'org-paradigma', label: 'Paradigma Student Press Organization', role: 'Advisor · Pimred · Reporter' },
        { type: 'project', id: 'pengabdian-ngenang-2023', label: 'Pengabdian Masyarakat — Pulau Ngenang', role: 'Paradigma · 2023' },
        { type: 'project', id: 'pengabdian-galang-2024', label: 'Pengabdian Masyarakat — Kampung Galang Baru', role: 'Paradigma · 2024' },
        { type: 'experience', id: 'exp-instructor-mtsn1', label: 'Instruktur Karya Tulis Ilmiah — MTsN 1 Batam', role: 'Pengalaman Profesional' }
      ]
    },
    {
      id: 'teamwork',
      name: 'Teamwork',
      featured: false,
      level: 'Kolaborasi',
      summary: 'Bekerja efektif dalam tim lintas disiplin—baik bersama fotografer, editor, programmer game/VR, maupun jajaran pengurus organisasi.',
      source: 'Produksi konten studio, proyek kolaboratif Project Based Learning, kepengurusan organisasi kampus, dan ikatan provinsi.',
      evidence: [
        { type: 'project', id: 'pbl-6-vr', label: 'Mahakarya VR Game', role: 'Juara 1 International PBL Expo' },
        { type: 'experience', id: 'exp-intern-luwis', label: 'Magang — Luwis Photo Studio', role: 'Tim Kreatif & Frontdesk' },
        { type: 'organization', id: 'org-paradigma', label: 'Paradigma Student Press Organization', role: 'Organisasi Kampus' },
        { type: 'organization', id: 'org-dubas', label: 'Ikatan Duta Bahasa Provinsi Kepri', role: 'Organisasi Provinsi' }
      ]
    },
    {
      id: 'adaptability',
      name: 'Adaptability',
      featured: false,
      level: 'Fleksibel',
      summary: 'Cepat menyesuaikan diri terhadap alat produksi baru (kamera darat hingga drone aerial), perubahan format konten, serta kebutuhan proyek yang dinamis.',
      source: 'Peralihan peran dari mahasiswa, reporter, magang frontdesk & videografer, hingga pekerja lepas multimedia.',
      evidence: [
        { type: 'experience', id: 'exp-freelance-luwis', label: 'Freelance Content Creator & Videographer', role: 'Ground & Aerial Drone' },
        { type: 'experience', id: 'exp-intern-luwis', label: 'Magang — Luwis Photo Studio', role: 'Konten & Layanan Klien' },
        { type: 'project', id: 'pbl-5-game', label: 'Game PC & Controller Custom', role: 'PBL · Unity & Arduino Uno' }
      ]
    },
    {
      id: 'problem-solving',
      name: 'Problem Solving',
      featured: false,
      level: 'Praktis',
      summary: 'Terbiasa mencari solusi cepat saat kendala produksi lapangan, menyesuaikan strategi konten berdasarkan performa audiens, dan mengatasi tantangan teknis proyek.',
      source: 'Dinamika syuting harian, pengelolaan redaksi, serta proyek rekayasa multimedia berbasis perangkat keras dan perangkat lunak.',
      evidence: [
        { type: 'experience', id: 'exp-freelance-luwis', label: 'Freelance Content Creator & Videographer', role: 'Produksi Lapangan' },
        { type: 'experience', id: 'exp-intern-luwis', label: 'Magang — Luwis Photo Studio', role: 'Optimasi Konten Reels' },
        { type: 'project', id: 'pbl-4-baterai', label: 'Aplikasi Mobile Pengukuran Baterai', role: 'PBL · IoT & Arduino Uno' },
        { type: 'organization', id: 'org-paradigma', label: 'Paradigma Student Press Organization', role: 'Manajemen Redaksi' }
      ]
    },
    {
      id: 'critical-thinking',
      name: 'Critical Thinking',
      featured: false,
      level: 'Analitis',
      summary: 'Mampu mengevaluasi data penelitian secara objektif, menyusun kerangka analisis konten, dan membedah argumen ilmiah secara terstruktur.',
      source: 'Riset Tugas Akhir metode campuran (EPIC Model), evaluasi kinerja redaksi, dan pengalaman melatih kompetisi karya tulis ilmiah.',
      evidence: [
        { type: 'project', id: 'tugas-akhir-bts', label: 'Tugas Akhir — Efektivitas Konten BTS', role: 'EPIC Model · Skor 4,381' },
        { type: 'experience', id: 'exp-instructor-mtsn1', label: 'Instruktur Karya Tulis Ilmiah — MTsN 1 Batam', role: 'Pembinaan Riset' },
        { type: 'organization', id: 'org-paradigma', label: 'Paradigma Student Press Organization', role: 'Evaluasi & Editorial' }
      ]
    }
  ],
  hard: [
    {
      id: 'videographer',
      name: 'Videographer (Ground & Aerial)',
      featured: true,
      level: 'Utama',
      summary: 'Pengambilan gambar video profesional baik darat (Sony A7III, seri Canon, gimbal, pencahayaan dasar) maupun udara (drone DJI Mini 4 & Mini 5 Pro) untuk kebutuhan branding dan media sosial.',
      source: 'Diperoleh dan diasah secara intensif melalui program magang serta proyek freelance di Luwis Photo Studio, ditambah proyek produksi video PBL.',
      evidence: [
        { type: 'experience', id: 'exp-intern-luwis', label: 'Magang — Luwis Photo Studio', role: 'Content Creator & Videographer' },
        { type: 'experience', id: 'exp-freelance-luwis', label: 'Freelance — Luwis Photo Studio', role: 'Sony A7III, Gimbal & DJI Drone' },
        { type: 'project', id: 'magang-bts-cinematic', label: 'Video BTS — Cinematic', role: '4,8 rb+ tayangan · Reels' },
        { type: 'project', id: 'magang-bts-narasi', label: 'Video BTS — Narasi Fotografer', role: '11,1 rb+ tayangan · Reels' },
        { type: 'project', id: 'pbl-3-aljabbar', label: 'Video Pembelajaran — Sekolah Al Jabbar', role: 'Live Action & 2D' }
      ]
    },
    {
      id: 'digital-marketing',
      name: 'Digital Marketing & Content Strategy',
      featured: true,
      level: 'Utama',
      summary: 'Perencanaan strategi konten media sosial, eksekusi konten BTS bernilai branding, penjadwalan publikasi, serta evaluasi performa akun Instagram dan TikTok.',
      source: 'Magang dan proyek freelance di Luwis Photo Studio serta penelitian ilmiah Tugas Akhir mengenai efektivitas konten BTS menggunakan EPIC Model.',
      evidence: [
        { type: 'project', id: 'tugas-akhir-bts', label: 'Tugas Akhir — Efektivitas Konten BTS', role: 'EPIC Model · 4,381' },
        { type: 'experience', id: 'exp-intern-luwis', label: 'Magang — Luwis Photo Studio', role: 'Riset & Performa Konten' },
        { type: 'project', id: 'magang-side-konten', label: 'Side Konten — "Ketika Fotografer Belibet"', role: '401 rb+ tayangan' },
        { type: 'experience', id: 'exp-freelance-luwis', label: 'Freelance — Luwis Photo Studio', role: 'Strategi Media Sosial' }
      ]
    },
    {
      id: 'writing-editorial',
      name: 'Writing and Editorial',
      featured: true,
      level: 'Utama',
      summary: 'Penulisan berita, artikel, naskah akademik, penyuntingan bahasa baku (UKBI Peringkat Unggul, skor 625), serta pengelolaan penerbitan buletin kampus.',
      source: 'Paradigma Student Press (Reporter hingga Pemimpin Redaksi), penulisan Tugas Akhir, dan peran pembina ekstrakurikuler KTI.',
      evidence: [
        { type: 'organization', id: 'org-paradigma', label: 'Paradigma Student Press Organization', role: 'Editor in Chief / Pimred' },
        { type: 'project', id: 'buletin-edisi-10', label: 'Buletin Lensa Paradigma — Edisi 10', role: 'PDF Lokal' },
        { type: 'project', id: 'tugas-akhir-bts', label: 'Tugas Akhir — Metode Campuran', role: 'PDF Lokal' },
        { type: 'experience', id: 'exp-instructor-mtsn1', label: 'Instruktur Karya Tulis Ilmiah — MTsN 1 Batam', role: '2022–2024' }
      ]
    },
    {
      id: 'capcut-desktop',
      name: 'CapCut Desktop',
      featured: false,
      level: 'Produksi',
      summary: 'Penyuntingan video cepat dan ritmis untuk format vertikal (Instagram Reels & TikTok), termasuk pemotongan klip, sinkronisasi musik, subtitle, dan color adjustment.',
      source: 'Alur kerja produksi konten harian selama magang dan proyek freelance di Luwis Photo Studio serta dokumentasi kegiatan kampus.',
      evidence: [
        { type: 'project', id: 'magang-side-konten', label: 'Side Konten — "Ketika Fotografer Belibet"', role: '401 rb+ tayangan' },
        { type: 'project', id: 'magang-bts-testimoni', label: 'Video BTS — Testimoni Klien', role: '5,1 rb+ tayangan' },
        { type: 'experience', id: 'exp-intern-luwis', label: 'Magang — Luwis Photo Studio', role: 'Editing & Publikasi' },
        { type: 'experience', id: 'exp-freelance-luwis', label: 'Freelance — Luwis Photo Studio', role: 'Produksi Konten' }
      ]
    },
    {
      id: 'adobe-premiere',
      name: 'Basic Adobe Premiere',
      featured: false,
      level: 'Produksi',
      summary: 'Penyuntingan video berdurasi lebih panjang seperti video pembelajaran, episode podcast multi-angle, serta klip sinematik dengan penggabungan aset visual.',
      source: 'Proyek berbasis pembelajaran (PBL), produksi siniar Paradigma, serta produksi video kreatif selama freelance.',
      evidence: [
        { type: 'project', id: 'pbl-3-aljabbar', label: 'Video Pembelajaran — Sekolah Al Jabbar', role: 'Live Action & Ilustrasi 2D' },
        { type: 'project', id: 'magang-bts-cinematic', label: 'Video BTS — Cinematic', role: 'Reels Sinematik' },
        { type: 'project', id: 'podcast-siniar-1', label: 'Siniar Paradigma — Episode 1', role: 'Produksi YouTube' },
        { type: 'experience', id: 'exp-freelance-luwis', label: 'Freelance — Luwis Photo Studio', role: 'Pengolahan Video' }
      ]
    },
    {
      id: 'photography',
      name: 'Photography',
      featured: false,
      level: 'Visual',
      summary: 'Pengambilan foto dokumentasi kegiatan, liputan jurnalistik lapangan, serta pemahaman komposisi visual di dalam dan luar ruangan.',
      source: 'Liputan jurnalistik Paradigma Student Press, kegiatan pengabdian masyarakat, serta lingkungan kerja studio foto.',
      evidence: [
        { type: 'organization', id: 'org-paradigma', label: 'Paradigma Student Press Organization', role: 'Liputan & Dokumentasi' },
        { type: 'project', id: 'pengabdian-galang-2024', label: 'Pengabdian — Kampung Galang Baru', role: '2024' },
        { type: 'project', id: 'pengabdian-ngenang-2023', label: 'Pengabdian — Pulau Ngenang', role: '2023' }
      ]
    },
    {
      id: 'canva-editing',
      name: 'Canva Editing & Layout',
      featured: false,
      level: 'Desain',
      summary: 'Pembuatan aset komunikasi visual, materi publikasi media sosial, presentasi, serta tata letak grafis untuk buletin dan dokumentasi organisasi.',
      source: 'Pengelolaan komunikasi visual Ikatan Duta Bahasa Provinsi Kepri, produksi buletin Paradigma, serta materi pendukung proyek kuliah.',
      evidence: [
        { type: 'organization', id: 'org-dubas', label: 'Public Relations Officer — Duta Bahasa Kepri', role: 'Desain & Publikasi' },
        { type: 'project', id: 'buletin-edisi-9', label: 'Buletin Lensa Paradigma — Edisi 9', role: 'Media Cetak · PDF' },
        { type: 'project', id: 'buletin-edisi-11', label: 'Buletin Paradigma — Edisi 11', role: 'Media Cetak · PDF' },
        { type: 'project', id: 'pbl-2-uiux', label: 'Desain UI/UX — Pembayaran Sampah', role: 'PBL · Semester 2' }
      ]
    },
    {
      id: 'scriptwriting',
      name: 'Scriptwriting',
      featured: false,
      level: 'Konten',
      summary: 'Menyusun alur cerita, daftar pertanyaan wawancara, struktur narasi video pendek, serta naskah untuk konten edukasi dan podcast.',
      source: 'Produksi video BTS bernarasi, panduan obrolan podcast kampus/organisasi, dan video pembelajaran Sekolah Al Jabbar.',
      evidence: [
        { type: 'project', id: 'magang-bts-narasi', label: 'Video BTS — Narasi Fotografer', role: 'Alur Narasi · 11,1 rb+ tayangan' },
        { type: 'project', id: 'pbl-3-podcast', label: 'Podcast Kampus (Host)', role: 'PBL · Semester 3' },
        { type: 'project', id: 'podcast-siniar-2', label: 'Siniar Paradigma — Episode 2', role: 'Pengarah Produksi' },
        { type: 'project', id: 'pbl-3-aljabbar', label: 'Video Pembelajaran — Sekolah Al Jabbar', role: 'Live Action' }
      ]
    },
    {
      id: 'project-management',
      name: 'Project Management',
      featured: false,
      level: 'Manajemen',
      summary: 'Mengatur linimasa produksi konten, koordinasi lintas anggota tim, supervisi penerbitan redaksi, serta pemantauan capaian target proyek.',
      source: 'Jabatan Pemimpin Redaksi & Pembina Paradigma Student Press, pengarah produksi siniar, serta kolaborasi PBL tim.',
      evidence: [
        { type: 'organization', id: 'org-paradigma', label: 'Paradigma Student Press Organization', role: 'Pemimpin Redaksi & Advisor' },
        { type: 'project', id: 'podcast-siniar-2', label: 'Siniar Paradigma — Episode 2', role: 'Pengarah Produksi Utama' },
        { type: 'project', id: 'pbl-6-vr', label: 'Mahakarya VR Game', role: 'Proyek Unggulan Sem 6' },
        { type: 'experience', id: 'exp-intern-luwis', label: 'Magang — Luwis Photo Studio', role: 'Jadwal & Evaluasi Konten' }
      ]
    },
    {
      id: 'microsoft-office',
      name: 'Microsoft Office',
      featured: false,
      level: 'Umum',
      summary: 'Pengolahan dokumen laporan ilmiah, penyusunan administrasi organisasi, materi ajar bimbingan KTI, serta rekap data operasional dasar.',
      source: 'Perkuliahan dan Tugas Akhir di Polibatam, bimbingan siswa MTsN 1 Batam, serta operasional frontdesk saat magang.',
      evidence: [
        { type: 'project', id: 'tugas-akhir-bts', label: 'Tugas Akhir — Efektivitas Konten BTS', role: 'Laporan & Riset' },
        { type: 'experience', id: 'exp-instructor-mtsn1', label: 'Instruktur Karya Tulis Ilmiah — MTsN 1 Batam', role: 'Materi Bimbingan' },
        { type: 'experience', id: 'exp-intern-luwis', label: 'Magang — Luwis Photo Studio', role: 'Asisten Admin Frontdesk' }
      ]
    }
  ],
  languages: [
    { name: 'Indonesian', level: 'Active · UKBI Skor 625 (Unggul)' },
    { name: 'English', level: 'Passive' }
  ]
};

/* ============================================================
   PENDIDIKAN (dengan detail jurusan, kesibukan & Google Maps)
   ============================================================ */
var EDUCATION_DATA = [
  {
    id: 'edu-polibatam',
    shortLabel: 'Perguruan Tinggi',
    institution: 'Politeknik Negeri Batam',
    degree: 'D4 — Teknologi Rekayasa Multimedia (Bachelor of Applied Science)',
    department: 'Jurusan Teknik Informatika',
    gpa: 'IPK 3.90 / 4.00',
    period: 'Jun 2022 — Jun 2026',
    programUrl: 'https://if.polibatam.ac.id/trm/index.html',
    summary: 'Menempuh pendidikan vokasi terapan berbasis Project Based Learning (PBL) dengan fokus produksi multimedia, konten digital, komunikasi visual, dan riset terapan.',
    activities: [
      'Menyelesaikan rangkaian proyek PBL Semester 2–6: UI/UX, video pembelajaran live action + ilustrasi 2D, podcast, aplikasi IoT baterai, game PC + controller Arduino, hingga Mahakarya VR Game.',
      'Aktif selama 3 tahun di Paradigma Student Press (Reporter → Pemimpin Redaksi → Pembina), menerbitkan buletin kampus, memproduksi Siniar Paradigma, dan menjalankan 2 program pengabdian masyarakat.',
      'Menjalani magang industri sekaligus riset Tugas Akhir metode campuran (EPIC Model) di Luwis Photo Studio, serta menjadi PR Officer Ikatan Duta Bahasa Provinsi Kepulauan Riau.',
      'Mengajar ekstrakurikuler Karya Tulis Ilmiah di MTs Negeri 1 Batam (2022–2024) dan membimbing tim lomba majalah kampus.'
    ],
    address: 'Jl. Ahmad Yani, Teluk Tering, Kec. Batam Kota, Kota Batam, Kepulauan Riau 29461',
    mapEmbedUrl: 'https://www.google.com/maps?q=Politeknik+Negeri+Batam,+Jl.+Ahmad+Yani,+Batam+Kota&z=16&output=embed',
    mapExternalUrl: 'https://www.google.com/maps/search/?api=1&query=Politeknik+Negeri+Batam,+Jl.+Ahmad+Yani,+Batam+Kota'
  },
  {
    id: 'edu-man2',
    shortLabel: 'Pendidikan Menengah',
    institution: 'Madrasah Aliyah Negeri 2 Batam',
    degree: 'Senior High School — Mathematics and Natural Sciences (MIPA)',
    department: 'Jurusan Matematika dan Ilmu Pengetahuan Alam',
    gpa: '',
    period: 'Jun 2019 — Apr 2022',
    programUrl: '',
    summary: 'Membangun fondasi akademik sains sekaligus menekuni riset ilmiah, kepenulisan, esai, dan argumentasi bahasa Indonesia yang menjadi bekal kuat di bangku kuliah.',
    activities: [
      'Aktif dalam kegiatan karya tulis ilmiah (KTI) hingga menembus ajang nasional Sastra 4.0 (Juara 1) dan Madrasah Young Research Supercamp / MYRES Kemenag (Top 50 Finalis).',
      'Mengasah kemampuan berpikir kritis dan komunikasi lisan melalui kompetisi Debat Bahasa Indonesia (Finalis 2021) dan Lomba Esai ISHOC tingkat Provinsi Kepulauan Riau.'
    ],
    address: 'Jl. Golden Prawn, Bengkong Laut, Kota Batam, Kepulauan Riau',
    mapEmbedUrl: 'https://www.google.com/maps?q=MAN+2+Batam,+Jalan+Golden+Prawn,+Bengkong+Laut,+Batam&z=16&output=embed',
    mapExternalUrl: 'https://www.google.com/maps/search/?api=1&query=MAN+2+Batam,+Jalan+Golden+Prawn,+Bengkong+Laut,+Batam'
  }
];

/* ============================================================
   AWARDS & ACHIEVEMENTS
   Memprioritaskan capaian masa kuliah; masa SMA dibatasi pada
   pencapaian nasional paling relevan agar tidak mendominasi.
   ============================================================ */
var AWARDS_DATA = {
  college: [
    {
      id: 'award-pcfest-2026',
      group: 'edu-polibatam',
      level: 'Nasional · 2026',
      year: '2026',
      badge: 'Juara 1 (Pembimbing)',
      title: 'Juara 1 sebagai Pembimbing — Kategori Master Campus Magazine',
      org: 'Polytechnic Creative Festival (PC Fest) · September 2026',
      desc: 'Membimbing tim Semangat 89 hingga meraih Juara 1 Kategori Master Campus Magazine pada Polytechnic Creative Festival, 31 Agustus – 2 September 2026.',
      actionLabel: 'Lihat Piagam (2)',
      media: [
        { type: 'image', src: 'assets/piagam-pcfest-2026-1.webp', alt: 'Sertifikat Juara 1 Pembimbing PC Fest 2026' },
        { type: 'image', src: 'assets/piagam-pcfest-2026-2.webp', alt: 'Susunan Tim Semangat 89 — Ilham sebagai Pembimbing' }
      ]
    },
    {
      id: 'award-pbl-2025',
      group: 'edu-polibatam',
      level: 'Internasional · 2025',
      year: '2025',
      badge: 'Juara 1',
      title: '1st Place — Web & Mobile Application, International PBL Expo',
      org: 'International PBL Expo · Mahakarya VR Game · 2025',
      desc: 'Mengembangkan Mahakarya VR Game bersama tim PBL Semester 6 hingga meraih Juara 1 pada Kategori Web and Mobile Application di International PBL Expo 2025.',
      actionLabel: 'Lihat Piagam',
      media: [
        { type: 'image', src: 'assets/sertifikat-pbl-expo-2025.webp', alt: 'Juara 1 — International PBL Expo 2025' }
      ]
    },
    {
      id: 'award-pcf-2024',
      group: 'edu-polibatam',
      level: 'Nasional · 2024',
      year: '2024',
      badge: 'Juara 1',
      title: '1st Place — Content Category, Campus Magazine Competition',
      org: 'Polytechnic Creative Festival (PC Fest) · 2024',
      desc: 'Meraih Juara 1 Kategori Konten pada Lomba Majalah Kampus tingkat nasional, Polytechnic Creative Festival 2024.',
      actionLabel: 'Lihat Piagam',
      media: [
        { type: 'image', src: 'assets/sertifikat-pcf-2024.webp', alt: 'Juara 1 — Lomba Majalah Kampus PC Fest 2024' }
      ]
    },
    {
      id: 'award-dubas-2024',
      group: 'edu-polibatam',
      level: 'Provinsi · 2024',
      year: '2024',
      badge: 'Top 10 Finalis',
      title: 'Top 10 Finalis — Duta Bahasa Provinsi Kepulauan Riau',
      org: 'Balai Bahasa Provinsi Kepulauan Riau · 2024',
      desc: 'Terpilih sebagai Top 10 Finalis Language Ambassador (Duta Bahasa) Provinsi Kepulauan Riau 2024 dan melanjutkan kiprah sebagai Public Relations Officer.',
      actionLabel: 'Detail',
      media: [
        { type: 'badge', kicker: 'Top 10 · 2024', title: 'Duta Bahasa Provinsi Kepulauan Riau' }
      ]
    },
    {
      id: 'award-pcf-2023',
      group: 'edu-polibatam',
      level: 'Nasional · 2023',
      year: '2023',
      badge: 'Juara 2',
      title: '2nd Place — News Category, Campus Magazine Competition',
      org: 'Polytechnic Creative Festival (PC Fest) · 2023',
      desc: 'Meraih Juara 2 Kategori Berita pada Lomba Majalah Kampus, Polytechnic Creative Festival 2023.',
      actionLabel: 'Detail',
      media: [
        { type: 'badge', kicker: 'Juara 2 · 2023', title: 'PC Fest — Kategori Berita' }
      ]
    }
  ],
  highSchool: [
    {
      id: 'award-sastra-2021',
      group: 'edu-man2',
      year: '2021',
      badge: 'Juara 1 Nasional',
      title: 'Juara 1 — Karya Tulis Ilmiah Nasional Sastra 4.0',
      org: 'MAN 2 Batam · 2021',
      desc: 'Meraih Juara 1 pada Lomba Karya Tulis Ilmiah Nasional Sastra 4.0 tahun 2021.',
      actionLabel: 'Piagam',
      media: [
        { type: 'image', src: 'assets/sertifikat-sastra-2021.webp', alt: 'Juara 1 — Karya Tulis Ilmiah Nasional Sastra 4.0' }
      ]
    },
    {
      id: 'award-myres-2021',
      group: 'edu-man2',
      year: '2021',
      badge: 'Top 50 Nasional',
      title: 'Top 50 Finalis — Madrasah Young Research Supercamp (MYRES)',
      org: 'Kementerian Agama RI · 2021',
      desc: 'Masuk Top 50 Finalis Lomba Karya Tulis Ilmiah Nasional pada program Madrasah Young Research Supercamp oleh Kementerian Agama, 2021.',
      actionLabel: 'Piagam',
      media: [
        { type: 'image', src: 'assets/sertifikat-myres-2021.webp', alt: 'Top 50 Finalis — Madrasah Young Research Supercamp' }
      ]
    }
  ]
};