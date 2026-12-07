import type { Slide } from './types';
import e1990 from '../assets/eras/e1990.png';
import e2000 from '../assets/eras/e2000.jpg';
import e2010 from '../assets/eras/e2010.jpg';
import e2020 from '../assets/eras/e2020.png';
import eNext from '../assets/eras/enext.jpg';
import ai1 from '../assets/eras/ai1.jpg';
import ai2 from '../assets/eras/ai2.png';
import ai3 from '../assets/eras/ai3.png';
import ai4 from '../assets/eras/ai4.jpg';
import ai5 from '../assets/eras/ai5.jpg';
import dash from '../assets/eras/dash.jpg';
import openai from '../assets/logos/openai-icon.svg';
import gemini from '../assets/logos/google-gemini.svg';
import claude from '../assets/logos/claude-icon.svg';
import perplexity from '../assets/logos/perplexity.svg';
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
    id: '02', section: 'opening', type: 'timeline', title: 'The World is Changing',
    message: 'Setiap era teknologi mengubah cara manusia hidup dan bekerja.',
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
    id: '03', section: 'opening', type: 'questions', title: 'Who Has Used AI?', flags: ['interactive'],
    questions: [
      'Siapa yang pernah menggunakan ChatGPT, Gemini, atau AI lainnya?',
      'Siapa yang pernah menggunakan AI untuk membuat tulisan?',
      'Siapa yang pernah membuat gambar dengan AI?',
      'Siapa yang sudah memakai AI untuk pekerjaan sehari-hari?',
    ],
    notes: 'Minta audiens mengangkat tangan di tiap pertanyaan. Beri ruang interaksi, komentari singkat. Tujuannya mengukur tingkat familiaritas.',
  },
  {
    id: '04', section: 'part1', type: 'split', title: 'What is Artificial Intelligence?',
    subtitle: 'AI adalah teknologi yang memungkinkan komputer melakukan tugas yang biasanya membutuhkan kecerdasan manusia.',
    points: ['Mengenali pola', 'Memahami bahasa', 'Menganalisis informasi', 'Menghasilkan konten', 'Membantu keputusan'],
    flow: [{ label: 'Manusia' }, { label: 'Data' }, { label: 'AI' }],
    message: 'AI bukan manusia dan tidak punya pengalaman hidup; ia memproses informasi berdasarkan **model, data, dan instruksi**.',
    notes: 'Tekankan bahwa AI adalah alat. Ia tidak "mengerti" seperti manusia; ia memproses pola dari data dan instruksi.',
  },
  {
    id: '05', section: 'part1', type: 'timeline', title: 'Evolution of AI',
    timeline: [
      { label: 'Traditional AI', desc: 'Aturan & logika', img: ai1, imgPos: '50% 35%' },
      { label: 'Machine Learning', desc: 'Belajar dari data', img: ai2, imgFit: 'contain' },
      { label: 'Deep Learning', desc: 'Neural networks', img: ai3, imgFit: 'contain' },
      { label: 'Generative AI', desc: 'Menghasilkan konten', img: ai4, imgPos: '50% 50%' },
      { label: 'Agentic AI', desc: 'Merencanakan & menjalankan tugas', img: ai5, imgPos: '50% 40%' },
    ],
    notes: 'AI bukan hal baru: rekomendasi YouTube, filter spam, pengenalan wajah. Perubahan besar sekarang: generatif, multimodal, dan mampu menjalankan tugas.',
  },
  {
    id: '06', section: 'part1', type: 'cards', title: 'Generative AI: More Than Chat', cols: 3,
    cards: [
      { title: 'Text' }, { title: 'Image' }, { title: 'Audio & Voice' },
      { title: 'Video' }, { title: 'Document Analysis' }, { title: 'Code' },
    ],
    message: 'AI bukan hanya tempat bertanya, tapi juga membantu **menghasilkan sesuatu**.',
    notes: 'Contohkan satu per satu secara singkat: menulis, membuat gambar, suara, video, menganalisis dokumen, menulis kode.',
  },
  {
    id: '07', section: 'part1', type: 'cards', title: 'AI Ecosystem', cols: 4,
    cards: [
      { title: 'ChatGPT', desc: 'General AI assistant', logo: openai },
      { title: 'Google Gemini', desc: 'AI & ekosistem Google', logo: gemini },
      { title: 'Claude', desc: 'Reasoning, pekerjaan teks & dokumen', logo: claude },
      { title: 'Perplexity', desc: 'Riset & pencarian dengan referensi', logo: perplexity },
    ],
    message: 'Tidak harus pakai semua. Pahami fungsi, **pilih sesuai kebutuhan**.',
    notes: 'Logo merek dipakai hanya untuk identifikasi. Tidak ada yang "terbaik mutlak"; tergantung kebutuhan.',
  },
  {
    id: '08', section: 'part1', type: 'comparison', title: 'From AI Assistant to AI Agent',
    comparison: {
      left: { title: 'AI Assistant', items: ['Menjawab pertanyaan', 'Menunggu instruksi', 'Memberikan saran', 'Membantu pekerjaan'] },
      right: { title: 'AI Agent', items: ['Menjalankan rangkaian tugas', 'Dapat merencanakan langkah', 'Dapat menggunakan tools', 'Membantu mengeksekusi workflow'] },
    },
    flow: [{ label: 'Goal' }, { label: 'Planning' }, { label: 'Tools' }, { label: 'Execution' }, { label: 'Result' }],
    message: 'Agentic AI dijalankan dengan **batasan, izin, dan pengawasan** yang tepat.',
    notes: 'Assistant menjawab; agent bertindak. Karena itu batasan, izin, dan pengawasan manusia penting.',
  },
  {
    id: '09', section: 'part2', type: 'comparison', title: 'AI is Changing How We Work', flags: ['interactive'],
    comparison: {
      left: { title: 'Before', items: ['Riset manual berjam-jam', 'Dokumentasi dari nol', 'Administrasi berulang', 'Materi seragam untuk semua', 'Keputusan tanpa ringkasan data'] },
      right: { title: 'With AI', items: ['Faster research', 'Smarter documentation', 'Automated administration', 'Personalized learning', 'Better decision support'] },
    },
    ask: 'Pekerjaan rutin apa yang paling banyak menyita waktu Bapak/Ibu?',
    notes: 'Tanyakan ke audiens, catat 2–3 jawaban. Gunakan jawaban sebagai jembatan ke slide berikutnya.',
  },
  {
    id: '10', section: 'part2', type: 'flowlist', title: 'AI for Teachers',
    flow: [{ label: 'Ide' }, { label: 'Prompt' }, { label: 'Rancangan materi' }],
    points: ['Modul ajar', 'Materi pembelajaran', 'Soal & kuis', 'Rubrik penilaian', 'Menyederhanakan materi sulit', 'Studi kasus'],
    message: 'AI membantu memulai; **guru tetap menentukan** kesesuaian dengan kurikulum, kompetensi, dan kondisi siswa.',
    notes: 'Tekankan guru sebagai pengambil keputusan akhir. AI mempercepat draft awal.',
  },
  {
    id: '11', section: 'part2', type: 'flowlist', title: 'AI for Administration',
    flow: [{ label: 'Manual work' }, { label: 'AI assistance' }, { label: 'Human review' }, { label: 'Final result' }],
    points: ['Draft surat/dokumen', 'Ringkasan rapat', 'Analisis spreadsheet', 'Penyusunan laporan', 'Klasifikasi data', 'Otomatisasi pekerjaan rutin'],
    message: 'Hemat waktu, tapi **angka, nama, tanggal, dan informasi resmi wajib diverifikasi manusia**.',
    notes: 'AI bisa salah (halusinasi). Verifikasi wajib untuk dokumen resmi.',
  },
  {
    id: '12', section: 'part2', type: 'demo', title: 'LIVE DEMO: From Prompt to Teaching Material', flags: ['demo'],
    subtitle: 'ChatGPT / Gemini · ±5 menit',
    promptKey: 'teaching',
    steps: [
      'Masukkan prompt', 'Tampilkan rancangan materi', 'Minta soal evaluasi',
      'Minta sederhanakan satu bagian', 'Tunjukkan hasil bisa diperbaiki lewat percakapan',
    ],
    resultHint: 'Tampilkan hasil ChatGPT / Gemini di sini (siapkan screenshot cadangan)',
    message: 'Tidak harus mulai dari halaman kosong. Beri **konteks, tujuan, instruksi jelas**. Hasil tetap ditinjau guru.',
    notes: 'Demo ±5 menit. Jika gagal, langsung pakai screenshot/rekaman cadangan. Pakai data dummy saja.',
  },
  {
    id: '13', section: 'part2', type: 'cards', title: 'AI in Teaching Factory', flags: ['interactive'], cols: 3,
    cards: [
      { title: 'Desain & Prototyping Produk' }, { title: 'Analisis Kualitas Produk' }, { title: 'Predictive Maintenance' },
      { title: 'Otomasi Produksi' }, { title: 'Customer Service berbasis AI' }, { title: 'Aplikasi Pendukung Operasional' },
    ],
    message: 'AI bukan hanya untuk jurusan IT; **lintas bidang** dan terhubung kebutuhan industri.',
    ask: 'Di bidang keahlian sekolah ini, pekerjaan apa yang paling mungkin dibantu AI?',
    notes: 'Ajak guru dari berbagai jurusan menjawab. Hubungkan ke kebutuhan industri.',
  },
  {
    id: '14', section: 'part3', type: 'flow', title: 'Behind Every Modern Application',
    cards: [
      { title: 'Frontend', desc: 'Tampilan' },
      { title: 'Backend', desc: 'Logika' },
      { title: 'Database', desc: 'Penyimpanan data' },
      { title: 'API', desc: 'Komunikasi antar-sistem' },
      { title: 'Cloud', desc: 'Infrastruktur' },
      { title: 'AI', desc: 'Kemampuan cerdas tambahan' },
    ],
    flow: [{ label: 'User' }, { label: 'Frontend' }, { label: 'Backend' }, { label: 'Database' }],
    message: 'Aplikasi modern = **gabungan komponen** yang bekerja bersama.',
    notes: 'Backend juga terhubung ke API eksternal, layanan AI, dan cloud. Gunakan analogi restoran: pelayan, dapur, gudang.',
  },
  {
    id: '15', section: 'part3', type: 'stack', title: 'Modern Web Development Stack',
    stack: [
      { category: 'Frontend', examples: 'React, Next.js', icons: [react, next], fn: 'Tampilan yang dilihat pengguna' },
      { category: 'Language', examples: 'JavaScript, TypeScript', icons: [js, ts], fn: 'Bahasa untuk menulis logika' },
      { category: 'Backend', examples: 'Node.js, Express', icons: [node, express], fn: 'Proses & aturan bisnis' },
      { category: 'Database', examples: 'PostgreSQL, MySQL', icons: [postgres, mysql], fn: 'Menyimpan data' },
      { category: 'Infrastructure', examples: 'Docker, Cloud', icons: [docker], fn: 'Menjalankan aplikasi' },
      { category: 'Automation', examples: 'n8n', icons: [n8n], fn: 'Otomatisasi alur kerja' },
    ],
    message: 'Teknologi dipilih sesuai **kebutuhan produk dan kemampuan tim**; tidak semua harus dipakai.',
    notes: 'Jangan masuk detail teknis. Cukup tunjukkan peta kategori.',
  },
  {
    id: '16', section: 'part3', type: 'demo', title: 'AI is Changing Software Development', flags: ['demo'],
    subtitle: 'AI Coding Agent · ±3 menit',
    points: ['AI-assisted coding', 'AI code review', 'Automated testing', 'AI coding agents', 'Build apps with natural language'],
    promptKey: 'dashboard',
    steps: ['Instruksi bahasa manusia', 'AI generate / modifikasi kode', 'Hasil dashboard di browser'],
    resultHint: 'Tampilkan dashboard hasil di browser (siapkan video cadangan)',
    resultImg: dash,
    message: 'AI bantu menulis kode, tapi **pemahaman sistem, keamanan, dan evaluasi hasil** tetap penting.',
    notes: 'Pakai project yang sudah disiapkan, tanpa setup dari nol. Siapkan screenshot/video cadangan.',
  },
  {
    id: '17', section: 'part3', type: 'flow', title: 'Automation: Let Technology Do the Repetitive Work', flags: ['demo'],
    flow: [
      { label: 'Form Submission' }, { label: 'Receive Data' }, { label: 'AI Processing' },
      { label: 'Generate Report' }, { label: 'Send Notification' },
    ],
    subtitle: 'Contoh di TEFA: dari formulir pesanan produk sampai notifikasi ke petugas',
    cards: [
      { title: 'Trigger', desc: 'Formulir pesanan produk masuk' },
      { title: 'Proses', desc: 'n8n + AI meringkas dan mengolah data', logo: n8n },
      { title: 'Output', desc: 'Laporan otomatis & notifikasi ke petugas' },
    ],
    message: 'Automation mengurangi pekerjaan berulang; **AI menambah kemampuan memahami & memproses informasi**.',
    notes: 'Demo n8n ±3 menit: tunjukkan trigger, proses data, output notifikasi. Workflow sudah berjalan, tanpa setup dari nol.',
  },
  {
    id: '18', section: 'part4', type: 'cards', title: 'The Next Wave of Technology', cols: 3,
    cards: [
      { title: 'Agentic AI', desc: 'Merencanakan & menjalankan tugas' },
      { title: 'Multimodal AI', desc: 'Teks, gambar, audio, video' },
      { title: 'AI-Native Software Dev', desc: 'AI inti proses pembuatan software' },
      { title: 'Local & Private AI', desc: 'Infrastruktur sendiri, fokus privasi' },
      { title: 'Physical AI & Robotics', desc: 'AI terhubung robot dan mesin' },
      { title: 'Cybersecurity & Privacy', desc: 'Perlindungan data & sistem' },
    ],
    message: 'Area tren yang **layak dipantau**, bukan jaminan berkembang dengan kecepatan sama.',
    notes: 'Bingkai sebagai tren/arah/potensi, bukan kepastian.',
  },
  {
    id: '19', section: 'part4', type: 'comparison', title: 'The Future of Education',
    comparison: {
      left: { title: 'Kelas Konvensional', items: ['Materi seragam', 'Satu arah', 'Teori dominan', 'Berpusat pada buku'] },
      right: { title: 'Berbantuan Teknologi', items: ['Personalized Learning', 'AI Learning Assistant', 'Interactive Simulation · VR & AR', 'Project & Industry-Based Learning'] },
    },
    message: 'Guru tidak bersaing dengan AI. **AI memperluas metode mengajar**; guru tetap membimbing, memberi konteks, membangun karakter.',
    notes: 'Hindari kesan teknologi menggantikan guru.',
  },
  {
    id: '20', section: 'part4', type: 'cards', title: 'Skills That Matter in the Future', flags: ['interactive'], cols: 4,
    cards: [
      { tag: 'HUMAN', title: 'Critical Thinking' }, { tag: 'HUMAN', title: 'Problem Solving' },
      { tag: 'HUMAN', title: 'Creativity' }, { tag: 'HUMAN', title: 'Communication' },
      { tag: 'HUMAN', title: 'Adaptability' }, { tag: 'TECH', title: 'AI Literacy' },
      { tag: 'TECH', title: 'Digital & Technical Skills' },
    ],
    message: 'Satu software saja tidak cukup: pahami masalah, tentukan solusi, evaluasi hasil, terus beradaptasi.',
    ask: 'Skill apa yang paling penting dimiliki siswa SMK ketika lulus nanti?',
    notes: 'Minta 2–3 jawaban audiens. Kaitkan dengan jawaban mereka.',
  },
  {
    id: '21', section: 'part4', type: 'quote', title: 'Human + AI: The New Collaboration',
    headline: 'Human + AI = Greater Possibilities',
    points: [
      'AI membantu kecepatan; manusia memberi arah.',
      'AI membantu analisis; manusia mengambil keputusan.',
      'AI menghasilkan alternatif; manusia memberi nilai dan tanggung jawab.',
    ],
    message: 'Masa depan bukan manusia melawan AI, tapi **manusia yang mampu bekerja bersama AI**.',
    notes: 'Rangkuman benang merah sesi.',
  },
  {
    id: '22', section: 'closing', type: 'closing', title: 'The Future Starts With Us', flags: ['interactive'],
    headline: "DON'T JUST FOLLOW TECHNOLOGY.|LEARN TO ADAPT. LEARN TO CREATE.",
    points: [
      'Guru: teknologi untuk meningkatkan kualitas pembelajaran.',
      'Tenaga kependidikan: teknologi untuk efisiensi kerja.',
      'Siswa: teknologi sebagai bekal menghadapi industri.',
    ],
    ask: 'Setelah sesi ini, satu hal apa yang ingin Bapak/Ibu coba menggunakan AI?',
    statement: 'Jangan hanya mengajarkan apa yang dibutuhkan industri hari ini. Mari kita persiapkan siswa agar mampu menghadapi industri masa depan.',
    closingLine: 'Thank You! — Teaching Factory, SMK Negeri 2 Pekanbaru',
    notes: 'Minta 2–3 audiens menjawab. Bacakan closing statement, tutup dengan "We are not just witnessing the future. We are building it, one technology at a time."',
  },
];
