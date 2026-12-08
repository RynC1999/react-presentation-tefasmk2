import type { Slide } from './types';
import e1990 from '../assets/eras/e1990.png';
import e2000 from '../assets/eras/e2000.jpg';
import e2010 from '../assets/eras/e2010.jpg';
import e2020 from '../assets/eras/e2020.png';
import eNext from '../assets/eras/enext.jpg';
import ai2 from '../assets/eras/ai2.png';
import ai3 from '../assets/eras/ai3.png';
import ai4 from '../assets/eras/ai4.jpg';
import ai5 from '../assets/eras/ai5.jpg';
import dash from '../assets/eras/dash.jpg';
import n8n from '../assets/logos/n8n.svg';
import react from '../assets/logos/react.svg';
import next from '../assets/logos/nextjs-icon.svg';
import js from '../assets/logos/javascript.svg';
import ts from '../assets/logos/typescript-icon.svg';
import node from '../assets/logos/nodejs-devicon.svg';
import express from '../assets/logos/express.svg';
import postgres from '../assets/logos/postgresql.svg';
import mysql from '../assets/logos/mysql-icon.svg';
import docker from '../assets/logos/docker-icon.svg';
import laravel from '../assets/logos/laravel.svg';
import mongodb from '../assets/logos/mongodb-icon.svg';
import redis from '../assets/logos/redis.svg';
import webby from '../assets/logos/webby.svg';
import netviro from '../assets/logos/netviro.svg';
import waviro from '../assets/logos/waviro.svg';
import smsviro from '../assets/logos/smsviro.svg';
import kanal from '../assets/logos/kanal.png';
import brosispku from '../assets/logos/brosispku.svg';

export const slides: Slide[] = [
  {
    id: '01', section: 'opening', type: 'cover',
    title: 'BEYOND AI',
    subtitle: 'Exploring the Future of Technology & Digital Transformation',
    info: 'Teaching Factory (TEFA) · SMK Negeri 2 Pekanbaru · Rabu, 9 Desember 2026',
    notes: 'Sambut audiens. Sampaikan tujuan sesi: wawasan AI, pemanfaatannya untuk pekerjaan, gambaran tech stack, dan tren masa depan.',
  },
  { id: '01b', section: 'opening', type: 'speaker', title: 'Speaker Profile' },
  {
    id: '01c', section: 'opening', type: 'cards', title: 'Tentang Perusahaan', cols: 3, logoBox: true, still: true,
    subtitle: 'Produk & layanan digital dari ekosistem Webby Digital',
    cards: [
      { title: 'Webby Digital', desc: 'Website, mobile apps, e-commerce & payment gateway', logo: webby },
      { title: 'Netviro', desc: 'Nama domain & web hosting', logo: netviro },
      { title: 'WAVIRO', desc: 'WhatsApp API & bot auto reply', logo: waviro },
      { title: 'SMSVIRO', desc: 'SMS masking, OTP & marketing', logo: smsviro },
      { title: 'KANAL', desc: 'Aplikasi task management & absensi', logo: kanal },
      { title: 'BROSISPKU', desc: 'Referensi kuliner & info kota Pekanbaru', logo: brosispku },
    ],
    notes: 'Perkenalkan perusahaan dan produk-produknya secara singkat.',
  },
  {
    id: '02', section: 'opening', type: 'timeline', title: 'The World is Changing',
    message: 'Setiap era teknologi mengubah cara manusia hidup dan bekerja. Perubahan berikutnya bukan hanya tentang **perangkat baru**, tetapi juga perubahan **proses dan cara mengambil keputusan**.',
    timeline: [
      { label: '1990s', desc: 'Internet', img: e1990, imgPos: 'left top' },
      { label: '2000s', desc: 'Digital & Mobile', img: e2000, imgPos: '50% 42%' },
      { label: '2010s', desc: 'Cloud & Social Media', img: e2010, imgPos: '50% 50%' },
      { label: '2020s', desc: 'Artificial Intelligence', img: e2020, imgPos: 'left top' },
      { label: 'Next', desc: 'Autonomous & Intelligent Systems', img: eNext, imgPos: '50% 12%' },
    ],
    notes: 'Internet mengubah akses informasi, smartphone mengubah komunikasi, AI mulai mengubah cara manusia berpikir dan bekerja.',
  },
  {
    id: '03a', section: 'part1', type: 'divider', title: 'THE TECHNOLOGY & AI REVOLUTION', label: 'PART 1',
    notes: 'Transisi ke Part 1.',
  },
  {
    id: '04', section: 'part1', type: 'timeline', compact: true, title: 'From Traditional Software to Intelligent Systems',
    subtitle: 'Perkembangan teknologi mengubah kemampuan sistem digital.',
    timeline: [
      { label: 'Traditional Software', desc: 'Menjalankan aturan dan logika yang ditentukan manusia.', code: 'if (email.contains("promo"))\n  spam = true;\nelse if (temp > 30)\n  fan = "ON";\nelse\n  fan = "OFF";' },
      { label: 'Machine Learning', desc: 'Mempelajari pola dari data.', img: ai2, imgFit: 'contain' },
      { label: 'Deep Learning', desc: 'Menggunakan neural networks untuk mengenali pola yang lebih kompleks.', img: ai3, imgFit: 'contain' },
      { label: 'Generative AI', desc: 'Menghasilkan teks, gambar, audio, video, dan kode.', img: ai4, imgPos: '50% 50%' },
      { label: 'Agentic AI', desc: 'Dapat merencanakan langkah dan menggunakan tools untuk menjalankan tugas dengan batasan tertentu.', img: ai5, imgPos: '50% 40%' },
    ],
    concept: 'AI memungkinkan komputer melakukan tugas yang biasanya membutuhkan kemampuan kognitif manusia, seperti mengenali pola, memahami bahasa, menganalisis informasi, dan membantu keputusan.',
    message: 'AI bukan manusia dan tidak memiliki pengalaman hidup seperti manusia. Output AI perlu dipahami berdasarkan **model, data, konteks, dan instruksi** yang diberikan.',
    notes: 'Berikan contoh sederhana: filter spam dan rekomendasi konten adalah contoh AI/ML yang sudah lama digunakan. Perubahan terbaru adalah kemampuan generatif, multimodal, dan agentic.',
  },
  {
    id: '06', section: 'part1', type: 'cards', title: 'Generative AI: More Than Chat', cols: 3,
    cards: [
      { title: 'Text', desc: 'Menulis, merangkum, menerjemahkan, dan menyusun ide.' },
      { title: 'Image', desc: 'Membuat ilustrasi, konsep visual, dan materi desain.' },
      { title: 'Audio & Voice', desc: 'Transkripsi, sintesis suara, dan interaksi suara.' },
      { title: 'Video', desc: 'Membantu menghasilkan dan mengolah konten video.' },
      { title: 'Document Analysis', desc: 'Membaca, merangkum, dan mengekstrak informasi dokumen.' },
      { title: 'Code', desc: 'Membantu menulis, menjelaskan, menguji, dan memperbaiki kode.' },
    ],
    message: 'AI bukan hanya tempat bertanya. AI juga dapat menjadi **alat untuk menghasilkan dan mengolah** berbagai jenis pekerjaan.',
    notes: 'Berikan contoh singkat tiap kemampuan. Hindari terlalu lama membahas daftar merek atau aplikasi.',
  },
  {
    id: '08', section: 'part1', type: 'comparison', compact: true, flowGroup: true, title: 'From AI Assistant to AI Agent',
    comparison: {
      left: { title: 'AI Assistant', items: ['Menjawab pertanyaan', 'Menunggu instruksi', 'Memberikan saran', 'Membantu menyelesaikan pekerjaan'] },
      right: { title: 'AI Agent', items: ['Menerima tujuan', 'Merencanakan langkah', 'Menggunakan tools dan layanan', 'Menjalankan rangkaian tugas', 'Mengembalikan hasil untuk ditinjau'] },
    },
    flow: [{ label: 'Goal' }, { label: 'Planning' }, { label: 'Tools' }, { label: 'Execution' }, { label: 'Result' }],
    example: 'Assistant dapat membantu menyusun email. Agent dapat menyiapkan draft, mencari informasi yang relevan, dan menjalankan tindakan tertentu jika memiliki akses serta izin.',
    message: 'Semakin besar kemampuan agent, semakin penting **pembatasan akses, izin, persetujuan manusia, dan audit aktivitas**.',
    notes: 'Assistant menjawab; agent bertindak. Karena itu batasan, izin, dan pengawasan manusia penting.',
  },  {
    id: '08a', section: 'part2', type: 'divider', title: 'AI & INDUSTRY TRANSFORMATION', label: 'PART 2',
    notes: 'Transisi ke Part 2.',
  },
  {
    id: '09', section: 'part2', type: 'cards', title: 'AI is Transforming Industries', flags: ['interactive'], cols: 4, compact: true,
    subtitle: 'AI mengubah workflow, bukan hanya menambahkan aplikasi baru.',
    cards: [
      { title: 'Education', items: ['Menyusun draft materi dan modul', 'Membuat soal berdasarkan tingkat kesulitan', 'Membantu personalisasi materi', 'Meringkas hasil evaluasi'] },
      { title: 'Software Development', items: ['AI-assisted coding', 'Code review dan debugging', 'Pembuatan unit test', 'Dokumentasi dan prototyping'] },
      { title: 'Manufacturing', items: ['Predictive maintenance', 'Computer vision untuk quality control', 'Analisis proses produksi', 'Otomasi dan dukungan robotika'] },
      { title: 'Business & Administration', items: ['Pengolahan dokumen', 'Ringkasan rapat dan laporan', 'Analisis data', 'Customer service dan workflow automation'] },
    ],
    ask: 'Dalam pekerjaan Bapak/Ibu, aktivitas rutin apa yang paling banyak menyita waktu dan berpotensi dibantu teknologi?',
    message: 'AI dapat membantu mempercepat proses, tetapi **manusia tetap menentukan tujuan, memeriksa hasil, dan bertanggung jawab** atas keputusan.',
    notes: 'Tanyakan ke audiens, catat 2–3 jawaban. Gunakan jawaban sebagai jembatan ke slide berikutnya.',
  },
  {
    id: '10', section: 'part2', type: 'flowlist', title: 'AI in Education: Empowering Teachers',
    flow: [{ label: 'Ide' }, { label: 'Prompt' }, { label: 'Draft Materi' }, { label: 'Review Guru' }, { label: 'Materi Final' }],
    points: [
      'Menyusun rancangan modul ajar', 'Membuat soal dan kuis', 'Membuat rubrik penilaian',
      'Menyederhanakan materi sulit', 'Menyusun studi kasus sesuai bidang keahlian', 'Menyesuaikan materi untuk kebutuhan belajar yang berbeda',
    ],
    exampleLabel: 'Contoh kasus',
    example: 'Guru meminta AI membuat rancangan pembelajaran 90 menit tentang keamanan digital untuk siswa SMK. Guru kemudian meninjau kesesuaian kurikulum, memperbaiki konteks, dan menentukan aktivitas praktik.',
    message: 'AI membantu guru memulai dan mempercepat persiapan. **Guru tetap menentukan kualitas, konteks, nilai, dan arah** pembelajaran.',
    notes: 'Tekankan guru sebagai pengambil keputusan akhir. AI mempercepat draft awal.',
  },
  {
    id: '11', section: 'part2', type: 'comparison', compact: true, title: 'AI in Software Development: Beyond Writing Code',
    comparison: {
      left: { title: 'Sebelum AI', items: ['Menulis kode secara manual', 'Mencari bug satu per satu', 'Membuat dokumentasi', 'Menulis test dan boilerplate'] },
      right: { title: 'Dengan AI', items: ['Generate dan modifikasi kode', 'Membantu debugging', 'Code review', 'Generate test', 'Membantu memahami codebase', 'Menjalankan workflow melalui coding agent'] },
    },
    exampleLabel: 'Perubahan peran',
    example: 'Developer semakin perlu mengarahkan AI, memahami konteks sistem, mengevaluasi hasil, dan memastikan kualitas implementasi.',
    message: 'AI dapat mempercepat coding, tetapi **tidak otomatis memahami seluruh kebutuhan bisnis, arsitektur, risiko, dan konsekuensi teknis** sebuah sistem.',
    notes: 'Tekankan perubahan peran developer: dari menulis semua kode menjadi mengarahkan dan mengevaluasi.',
  },
  {
    id: '12', section: 'part2', type: 'demo', title: 'LIVE DEMO: From Prompt to Teaching Material', flags: ['demo'],
    subtitle: 'ChatGPT / Gemini · ±5 menit',
    promptKey: 'teaching',
    steps: [
      'Masukkan prompt', 'Tampilkan rancangan materi', 'Minta soal evaluasi',
      'Minta AI menyederhanakan satu bagian', 'Tunjukkan bahwa hasil dapat diperbaiki melalui percakapan',
    ],
    resultHint: 'Tampilkan hasil ChatGPT / Gemini di sini (siapkan screenshot cadangan)',
    message: 'Hasil yang baik dimulai dari **konteks, tujuan, dan instruksi yang jelas**. Output AI tetap perlu ditinjau manusia.',
    notes: 'Siapkan screenshot atau rekaman cadangan. Gunakan data dummy.',
  },
  {
    id: '13', section: 'part2', type: 'cards', title: 'AI in Teaching Factory', flags: ['interactive'], cols: 3, compact: true,
    cards: [
      { title: 'Desain & Prototyping Produk' }, { title: 'Analisis Kualitas Produk' }, { title: 'Predictive Maintenance' },
      { title: 'Otomasi Produksi' }, { title: 'Customer Service berbasis AI' }, { title: 'Aplikasi Pendukung Operasional' },
    ],
    flow: [
      { label: 'Formulir pesanan masuk' }, { label: 'Data diproses' }, { label: 'AI membuat ringkasan' },
      { label: 'Petugas meninjau' }, { label: 'Laporan & notifikasi' },
    ],
    ask: 'Di bidang keahlian sekolah ini, pekerjaan apa yang paling mungkin dibantu AI atau automation?',
    message: 'AI bukan hanya untuk jurusan IT. **Penerapannya lintas bidang** dan harus dikaitkan dengan kebutuhan industri.',
    notes: 'Ajak guru dari berbagai jurusan menjawab. Hubungkan ke kebutuhan industri. Contoh workflow: formulir pesanan masuk sampai laporan dan notifikasi.',
  },  {
    id: '13a', section: 'part3', type: 'divider', title: 'THE MODERN TECH STACK', label: 'PART 3',
    notes: 'Transisi ke Part 3.',
  },
  {
    id: '14', section: 'part3', type: 'flow', compact: true, title: 'Behind Every Modern Application',
    cards: [
      { title: 'Frontend', desc: 'Tampilan dan interaksi pengguna.' },
      { title: 'Backend', desc: 'Logika, proses, dan aturan bisnis.' },
      { title: 'Database', desc: 'Penyimpanan dan pengelolaan data.' },
      { title: 'API', desc: 'Komunikasi antar-aplikasi dan layanan.' },
      { title: 'Infrastructure / Cloud', desc: 'Tempat aplikasi dijalankan dan dikelola.' },
      { title: 'AI', desc: 'Kemampuan tambahan untuk memahami, menghasilkan, atau menganalisis informasi.' },
    ],
    flow: [{ label: 'User' }, { label: 'Frontend' }, { label: 'Backend' }, { label: 'Database' }],
    boxes: [
      { label: 'Catatan', text: 'Backend juga dapat terhubung ke API eksternal, layanan AI, message queue, dan cloud infrastructure.' },
      { label: 'Analogi restoran', text: 'Frontend = pelayan · Backend = dapur · Database = gudang & catatan persediaan · API = jalur komunikasi dengan pemasok atau layanan lain · Infrastructure = bangunan & fasilitas operasional.' },
    ],
    message: 'Aplikasi modern adalah **gabungan banyak komponen** yang harus dirancang agar bekerja bersama.',
    notes: 'Gunakan analogi restoran: pelayan, dapur, gudang, jalur pemasok, dan bangunan.',
  },
  {
    id: '15', section: 'part3', type: 'stack', compact: true, title: 'Modern Technology Stack',
    subtitle: 'Peta ekosistem teknologi modern, bukan pembahasan mendalam tiap teknologi.',
    stack: [
      { category: 'Frontend', examples: 'React, Next.js, Vue, Svelte', icons: [react, next], fn: 'Membangun tampilan aplikasi' },
      { category: 'Language', examples: 'JavaScript, TypeScript, Python, Go, Rust', icons: [js, ts], fn: 'Menulis logika dan membangun software' },
      { category: 'Backend', examples: 'Node.js, Express, Go, Rust, Laravel, Java', icons: [node, express, laravel], fn: 'API, proses, dan aturan bisnis' },
      { category: 'Database', examples: 'PostgreSQL, MySQL, MongoDB', icons: [postgres, mysql, mongodb], fn: 'Menyimpan dan mengelola data' },
      { category: 'Cache & Messaging', examples: 'Redis, Kafka', icons: [redis], fn: 'Mempercepat akses dan komunikasi proses' },
      { category: 'AI Infrastructure', examples: 'LLM, RAG, Vector Database, AI Agents', fn: 'Integrasi kemampuan AI' },
      { category: 'Infrastructure', examples: 'Docker, Kubernetes, Cloud', icons: [docker], fn: 'Menjalankan dan mengelola aplikasi' },
      { category: 'Automation', examples: 'n8n, workflow tools', icons: [n8n], fn: 'Mengotomatisasi proses berulang' },
    ],
    boxes: [
      { label: 'Sorotan Go', text: 'Banyak digunakan untuk backend services, API, concurrency, microservices, dan cloud infrastructure.' },
      { label: 'Sorotan Rust', text: 'Menonjol dalam performa dan memory safety; untuk systems programming dan software yang butuh kontrol resource.' },
    ],
    message: 'Tidak ada satu stack yang terbaik untuk semua kebutuhan. Pilih berdasarkan **masalah, kebutuhan produk, performa, keamanan, dan kemampuan tim**.',
    notes: 'Jangan membandingkan bahasa sebagai kompetisi. Jelaskan bahwa teknologi memiliki konteks penggunaan masing-masing. Hindari menyebut suatu teknologi sebagai pengganti universal teknologi lain.',
  },
  {
    id: '16', section: 'part3', type: 'demo', title: 'AI is Changing Software Development', flags: ['demo'],
    subtitle: 'AI Coding Agent · ±3 menit',
    promptKey: 'dashboard',
    steps: [
      'Berikan instruksi dalam bahasa manusia', 'AI membaca konteks project', 'AI membuat atau memodifikasi kode',
      'Developer menjalankan dan menguji hasil', 'Tampilkan hasil aplikasi di browser',
    ],
    resultHint: 'Tampilkan dashboard hasil di browser (siapkan video cadangan)',
    resultImg: dash,
    message: 'AI membantu menulis kode, tetapi **developer tetap bertanggung jawab** atas pemahaman sistem, keamanan, testing, dan kualitas hasil.',
    notes: 'Gunakan project yang sudah disiapkan. Jangan melakukan setup dari nol ketika presentasi berlangsung. Siapkan screenshot atau video cadangan.',
  },
  {
    id: '16b', section: 'part3', type: 'cards', compact: true, cols: 3, title: 'The Future of Software Engineering: From Coding to System Design',
    subtitle: "Don't Just Learn to Code. Learn to Engineer.",
    cards: [
      { tag: 'LEVEL 1', title: 'Code Writer', items: ['Menulis kode', 'Membuat fitur', 'Memperbaiki bug'] },
      { tag: 'LEVEL 2', title: 'AI-Assisted Developer', items: ['Mengarahkan AI', 'Memeriksa dan memperbaiki kode', 'Mengotomatisasi testing dan dokumentasi'] },
      { tag: 'LEVEL 3', title: 'System Thinker', items: ['Memahami business requirements', 'Merancang arsitektur sistem', 'Menentukan struktur dan relasi database', 'Memikirkan scalability dan performance', 'Menjaga security dan reliability', 'Mengintegrasikan layanan dan mengambil keputusan teknis'] },
    ],
    exampleLabel: 'Contoh kasus',
    example: 'AI dapat membantu membuat aplikasi order management. Namun, developer perlu menentukan bagaimana transaksi dijaga konsistensinya, bagaimana sistem menangani beban tinggi, bagaimana hak akses diatur, dan bagaimana sistem pulih saat layanan gagal.',
    message: "**Don't Sell Code. Sell Solutions.** Perusahaan membutuhkan orang yang mampu memahami masalah dan merancang solusi, bukan sekadar menghasilkan baris kode.",
    notes: 'Perubahan nilai seorang developer. System design, engineering judgment, dan pemahaman kebutuhan bisnis menjadi kemampuan yang sangat bernilai.',
  },
  {
    id: '16c', section: 'part3', type: 'cards', compact: true, cols: 4, title: 'Fundamental yang Tetap Wajib Dikuasai Junior Developer',
    cards: [
      { title: 'Programming Logic', desc: 'Memahami alur dan cara berpikir komputasional.' },
      { title: 'Data Structures & Algorithms', desc: 'Memahami efisiensi dan kompleksitas.' },
      { title: 'Database & SQL', desc: 'Memahami data dan relasinya.' },
      { title: 'HTTP & API', desc: 'Memahami komunikasi antar-sistem.' },
      { title: 'Operating Systems', desc: 'Memahami proses, memory, dan resource.' },
      { title: 'Networking', desc: 'Memahami konektivitas dan komunikasi.' },
      { title: 'Security', desc: 'Memahami ancaman dan perlindungan sistem.' },
      { title: 'Debugging & Testing', desc: 'Memverifikasi dan mengevaluasi hasil.' },
    ],
    message: 'Junior developer **tetap dibutuhkan**, tetapi harus memiliki fundamental yang kuat dan mampu menggunakan AI secara kritis.',
    notes: 'Jangan menyimpulkan junior developer tidak dibutuhkan. Tekankan bahwa junior tetap dibutuhkan, tetapi harus memiliki fundamental yang kuat dan mampu menggunakan AI secara kritis.',
  },
  {
    id: '17', section: 'part3', type: 'flow', compact: true, cols: 4, title: 'Automation: Let Technology Do the Repetitive Work', flags: ['demo'],
    subtitle: 'Contoh TEFA: dari formulir pesanan produk sampai notifikasi ke petugas.',
    flow: [
      { label: 'Form Submission' }, { label: 'Receive Data' }, { label: 'AI Processing' },
      { label: 'Generate Report' }, { label: 'Send Notification' },
    ],
    cards: [
      { title: 'Trigger', desc: 'Formulir pesanan produk masuk.' },
      { title: 'Process', desc: 'n8n menerima data dan AI membantu meringkas atau mengolah informasi.', logo: n8n },
      { title: 'Output', desc: 'Laporan otomatis dan notifikasi kepada petugas.' },
      { title: 'Human Review', desc: 'Petugas memeriksa hasil sebelum tindakan penting dilakukan.' },
    ],
    message: 'Automation mengurangi pekerjaan berulang. **AI menambah kemampuan memahami dan memproses informasi.**',
    notes: 'Demo n8n ±3 menit. Tunjukkan workflow yang sudah berjalan.',
  },  {
    id: '17a', section: 'part4', type: 'divider', title: "WHAT'S NEXT?", label: 'PART 4',
    notes: 'Transisi ke Part 4.',
  },
  {
    id: '18', section: 'part4', type: 'cards', title: 'The Next Wave of Technology', subtitle: 'Area perkembangan yang layak dipantau.', cols: 3, compact: true,
    cards: [
      { title: 'Agentic AI', desc: 'Sistem AI yang dapat merencanakan dan menjalankan tugas.' },
      { title: 'Multimodal AI', desc: 'Memproses teks, gambar, audio, dan video.' },
      { title: 'AI-Native Software Development', desc: 'AI menjadi bagian inti proses pembuatan software.' },
      { title: 'Local & Private AI', desc: 'Menjalankan model AI di infrastruktur sendiri untuk kebutuhan kontrol dan privasi tertentu.' },
      { title: 'Physical AI & Robotics', desc: 'AI terhubung dengan robot, mesin, dan lingkungan fisik.' },
      { title: 'Cybersecurity & Privacy', desc: 'Perlindungan data dan sistem menjadi semakin penting.' },
    ],
    message: 'Ini adalah **arah dan area perkembangan** teknologi yang layak diperhatikan, bukan jaminan bahwa semuanya berkembang dengan kecepatan yang sama.',
    notes: 'Bingkai sebagai tren, arah, dan potensi, bukan kepastian.',
  },
  {
    id: '18b', section: 'part4', type: 'cards', title: 'Privacy & Security in the AI Era', subtitle: 'Innovation Without Security Is a Risk.', cols: 4, compact: true,
    exampleLabel: 'Mengapa isu ini semakin penting?',
    example: 'AI semakin terhubung dengan dokumen, aplikasi, database, email, dan sistem internal. Kemampuan yang lebih besar juga dapat membawa risiko yang lebih besar.',
    cards: [
      { tag: 'RISIKO 1', title: 'Data Privacy & Leakage', desc: 'Data pelanggan, dokumen internal, source code, atau credential dimasukkan ke layanan AI tanpa memahami kebijakan dan konsekuensinya.' },
      { tag: 'RISIKO 2', title: 'Prompt Injection', desc: 'Instruksi berbahaya disisipkan ke input atau dokumen yang dibaca AI sehingga sistem dapat diarahkan melakukan tindakan yang tidak diinginkan.' },
      { tag: 'RISIKO 3', title: 'AI Agent Security', desc: 'Agent dengan akses ke email, file, database, atau internal API dapat menimbulkan risiko jika permission terlalu luas.' },
      { tag: 'RISIKO 4', title: 'AI-Generated Vulnerabilities', desc: 'Kode yang dihasilkan AI belum tentu aman. Tetap diperlukan review, testing, dan security assessment.' },
    ],
    message: 'Semakin powerful AI, semakin penting **privacy, security, dan tanggung jawab manusia**.',
    notes: 'Gunakan contoh sederhana dan hindari membagikan data sensitif saat demo. Tekankan bahwa keamanan bukan hanya urusan tim IT; setiap pengguna teknologi memiliki tanggung jawab.',
  },
  {
    id: '18c', section: 'part4', type: 'cards', title: 'Privacy & Security: Contoh Kasus Diskusi', subtitle: 'Bayangkan perusahaan memiliki AI Agent yang terhubung ke:', cols: 5, compact: true,
    cards: [
      { title: 'Database pelanggan' }, { title: 'Email perusahaan' }, { title: 'Google Drive' },
      { title: 'Internal API' }, { title: 'Sistem keuangan' },
    ],
    ask: 'Apa yang terjadi jika agent salah memahami instruksi, mengakses data yang tidak diperlukan, atau mengirimkan informasi kepada pihak yang tidak berhak?',
    message: 'Semakin banyak akses yang dimiliki agent, semakin besar **dampak kesalahan** yang mungkin terjadi.',
    notes: 'Ajak audiens berdiskusi singkat. Gunakan contoh sederhana dan hindari membagikan data sensitif.',
  },
  {
    id: '18d', section: 'part4', type: 'cards', title: 'Prinsip Perlindungan', cols: 5, compact: true,
    cards: [
      { tag: '1', title: 'Least Privilege', desc: 'Berikan akses minimum sesuai kebutuhan.' },
      { tag: '2', title: 'Human Approval', desc: 'Tindakan sensitif harus memerlukan persetujuan manusia.' },
      { tag: '3', title: 'Data Classification', desc: 'Bedakan data publik, internal, dan rahasia.' },
      { tag: '4', title: 'Audit Logging', desc: 'Aktivitas dan tindakan agent harus dapat ditelusuri.' },
      { tag: '5', title: 'Secure Infrastructure', desc: 'Terapkan authentication, authorization, encryption, dan access control.' },
    ],
    message: 'Keamanan bukan hanya urusan tim IT; **setiap pengguna teknologi memiliki tanggung jawab**.',
    notes: 'Tekankan bahwa keamanan bukan hanya urusan tim IT; setiap pengguna teknologi memiliki tanggung jawab.',
  },
  {
    id: '19', section: 'part4', type: 'comparison', compact: true, title: 'The Future of Education',
    comparison: {
      left: { title: 'Kelas Konvensional', items: ['Materi seragam', 'Pembelajaran satu arah', 'Teori dominan', 'Berpusat pada buku'] },
      right: { title: 'Pembelajaran Berbantuan Teknologi', items: ['Personalized learning', 'AI learning assistant', 'Interactive simulation (VR & AR)', 'Project-based dan industry-based learning'] },
    },
    exampleLabel: 'Peran guru',
    example: 'Membimbing proses belajar · Memberikan konteks dan pengalaman · Membangun karakter dan etika · Memvalidasi informasi · Membantu siswa berpikir kritis dan mandiri.',
    message: 'Guru tidak bersaing dengan AI. **AI dapat memperluas metode mengajar**, sementara guru tetap memegang peran penting dalam pendidikan.',
    notes: 'Hindari kesan teknologi menggantikan guru.',
  },
  {
    id: '20', section: 'part4', type: 'cards', title: 'Skills That Matter in the Future', flags: ['interactive'], cols: 4, compact: true,
    cards: [
      { tag: 'HUMAN', title: 'Critical Thinking' }, { tag: 'HUMAN', title: 'Problem Solving' },
      { tag: 'HUMAN', title: 'Creativity' }, { tag: 'HUMAN', title: 'Communication' },
      { tag: 'HUMAN', title: 'Adaptability' }, { tag: 'HUMAN', title: 'Collaboration' },
      { tag: 'TECH', title: 'AI Literacy' }, { tag: 'TECH', title: 'Digital Literacy' },
      { tag: 'TECH', title: 'Programming & Technical Skills' }, { tag: 'TECH', title: 'Data Literacy' },
      { tag: 'TECH', title: 'Cybersecurity Awareness' },
    ],
    ask: 'Skill apa yang paling penting dimiliki siswa SMK ketika lulus nanti?',
    message: 'Menguasai satu software saja tidak cukup. Seseorang harus mampu **memahami masalah, memilih solusi, mengevaluasi hasil, dan terus beradaptasi**.',
    notes: 'Minta 2–3 audiens menjawab. Hubungkan jawaban mereka dengan kebutuhan industri dan pentingnya fundamental.',
  },
  {
    id: '21', section: 'part4', type: 'quote', title: 'Human + AI: The New Collaboration',
    headline: 'Human + AI = Greater Possibilities',
    points: [
      'AI membantu kecepatan; manusia memberi arah.',
      'AI membantu analisis; manusia mengambil keputusan.',
      'AI menghasilkan alternatif; manusia memberi nilai dan tanggung jawab.',
    ],
    message: 'Masa depan bukan manusia melawan AI. Masa depan adalah **manusia yang mampu bekerja bersama AI** dengan pemahaman, kreativitas, dan tanggung jawab.',
    notes: 'Rangkuman benang merah sesi.',
  },
  {
    id: '22', section: 'closing', type: 'closing', title: 'The Future Starts With Us', flags: ['interactive'],
    headline: "DON'T JUST FOLLOW TECHNOLOGY.|LEARN TO ADAPT. LEARN TO CREATE.",
    points: [
      'Guru: gunakan teknologi untuk meningkatkan kualitas pembelajaran.',
      'Tenaga kependidikan: gunakan teknologi untuk meningkatkan efisiensi dan kualitas layanan.',
      'Siswa: jadikan teknologi sebagai bekal untuk memahami dan menghadapi kebutuhan industri.',
    ],
    ask: 'Setelah sesi ini, satu hal apa yang ingin Bapak/Ibu coba menggunakan AI atau teknologi?',
    statement: 'Jangan hanya mengajarkan apa yang dibutuhkan industri hari ini. Mari kita persiapkan siswa agar mampu menghadapi industri masa depan.',
    closingLine: 'Thank You! Teaching Factory · SMK Negeri 2 Pekanbaru',
    finale: 'We are not just witnessing the future. We are building it, one technology at a time.',
    notes: 'Minta 2–3 audiens menjawab. Bacakan closing statement, lalu tutup dengan kalimat penutup.',
  },
];
