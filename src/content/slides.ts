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
import vue from '../assets/logos/vue.svg';
import svelte from '../assets/logos/svelte.svg';
import astro from '../assets/logos/astro.svg';
import python from '../assets/logos/python.svg';
import go from '../assets/logos/go.svg';
import rust from '../assets/logos/rust.svg';
import java from '../assets/logos/java.svg';
import csharp from '../assets/logos/csharp.svg';
import elastic from '../assets/logos/elastic.svg';
import clickhouse from '../assets/logos/clickhouse.svg';
import qdrant from '../assets/logos/qdrant-icon.svg';
import kubernetes from '../assets/logos/kubernetes.svg';
import aws from '../assets/logos/aws.svg';
import azure from '../assets/logos/azure.svg';
import gcp from '../assets/logos/gcp.svg';
import cloudflare from '../assets/logos/cloudflare.svg';
import terraform from '../assets/logos/terraform.svg';
import githubactions from '../assets/logos/githubactions.svg';
import kafka from '../assets/logos/kafka.svg';
import rabbitmq from '../assets/logos/rabbitmq.svg';
import temporal from '../assets/logos/temporal.svg';
import cursor from '../assets/logos/cursor.svg';
import copilot from '../assets/logos/copilot.svg';
import mcp from '../assets/logos/mcp.svg';
import claude from '../assets/logos/claude-icon.svg';
import openai from '../assets/logos/openai-icon.svg';
import gemini from '../assets/logos/google-gemini.svg';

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
    id: '09', section: 'part2', type: 'cards', title: 'AI is Transforming Industries', cols: 4, compact: true,
    subtitle: 'AI mengubah workflow, bukan hanya menambahkan aplikasi baru.',
    cards: [
      { title: 'Education', items: ['Menyusun draft materi dan modul', 'Membuat soal berdasarkan tingkat kesulitan', 'Membantu personalisasi materi', 'Meringkas hasil evaluasi'] },
      { title: 'Software Development', items: ['AI-assisted coding', 'Code review dan debugging', 'Pembuatan unit test', 'Dokumentasi dan prototyping'] },
      { title: 'Manufacturing', items: ['Predictive maintenance', 'Computer vision untuk quality control', 'Analisis proses produksi', 'Otomasi dan dukungan robotika'] },
      { title: 'Business & Administration', items: ['Pengolahan dokumen', 'Ringkasan rapat dan laporan', 'Analisis data', 'Customer service dan workflow automation'] },
    ],
    message: 'AI dapat membantu mempercepat proses, tetapi **manusia tetap menentukan tujuan, memeriksa hasil, dan bertanggung jawab** atas keputusan.',
    notes: 'AI mengubah workflow di berbagai bidang. Tekankan bahwa manusia tetap menentukan tujuan dan bertanggung jawab atas keputusan.',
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
    id: '13', section: 'part2', type: 'cards', title: 'AI in Teaching Factory', cols: 3, compact: true, cardGroup: true, flowGroup: true,
    cards: [
      { title: 'Desain & Prototyping Produk' }, { title: 'Analisis Kualitas Produk' }, { title: 'Predictive Maintenance' },
      { title: 'Otomasi Produksi' }, { title: 'Customer Service berbasis AI' }, { title: 'Aplikasi Pendukung Operasional' },
    ],
    flow: [
      { label: 'Formulir pesanan masuk' }, { label: 'Data diproses' }, { label: 'AI membuat ringkasan' },
      { label: 'Petugas meninjau' }, { label: 'Laporan & notifikasi' },
    ],
    message: 'AI bukan hanya untuk jurusan IT. **Penerapannya lintas bidang** dan harus dikaitkan dengan kebutuhan industri.',
    notes: 'Hubungkan ke kebutuhan industri. Contoh workflow: formulir pesanan masuk sampai laporan dan notifikasi.',
  },  {
    id: '13a', section: 'part3', type: 'divider', title: 'THE MODERN TECH STACK', label: 'PART 3',
    notes: 'Transisi ke Part 3.',
  },
  {
    id: '14', section: 'part3', type: 'flow', compact: true, title: 'Behind Every Modern Application', flowGroup: true, cardGroup: true, boxGroup: true,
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
    id: '15', section: 'part3', type: 'stack', compact: true, title: 'The Modern Technology Stack',
    subtitle: 'A look at the technologies powering today\'s digital products.',
    stack: [
      { category: 'Frontend', examples: 'React, Next.js, Vue.js, Svelte, Astro', icons: [react, next, vue, svelte, astro], fn: 'Tampilan dan interaksi pengguna' },
      { category: 'Backend & Languages', examples: 'Node.js/TS, Python, Go, Rust, Java/C#, PHP/Laravel', icons: [node, ts, python, go, rust, java, csharp, laravel], fn: 'Logika bisnis, API, autentikasi, proses server' },
      { category: 'Database & Data', examples: 'PostgreSQL, MySQL, MongoDB, Redis, Elasticsearch, Qdrant/pgvector, ClickHouse', icons: [postgres, mysql, mongodb, redis, elastic, qdrant, clickhouse], fn: 'Menyimpan, mencari, dan menganalisis data' },
      { category: 'AI Infrastructure', examples: 'LLM, RAG, AI Agents, Vector DB, Local LLM, AI API, MCP', icons: [openai, gemini, claude, qdrant, mcp], fn: 'Mengintegrasikan AI ke aplikasi secara aman' },
      { category: 'Infrastructure & DevOps', examples: 'Docker, Kubernetes, AWS/Azure/GCP, Cloudflare, Terraform, CI/CD', icons: [docker, kubernetes, aws, azure, gcp, cloudflare, terraform, githubactions], fn: 'Menjalankan, mengelola, dan men-deploy aplikasi' },
      { category: 'Automation & Integration', examples: 'n8n, Kafka, RabbitMQ, Temporal, API Integration', icons: [n8n, kafka, rabbitmq, temporal], fn: 'Workflow, event streaming, dan integrasi' },
      { category: 'AI-Assisted Dev', examples: 'GitHub Copilot, Cursor, Claude Code, Antigravity, Codex', icons: [copilot, cursor, claude, gemini, openai], fn: 'Membantu memahami codebase, mengubah kode, testing' },
    ],
    message: 'Aplikasi modern dibangun dari **ekosistem teknologi**, bukan satu bahasa. Tren bukan berarti harus dipakai semua; pilih berdasarkan **kebutuhan produk, performa, keamanan, biaya, dan kemampuan tim**.',
    notes: 'Jangan membacakan seluruh daftar; satu contoh sederhana per kategori. Go dan Rust menarik diperhatikan (Go: sederhana, kuat untuk backend, concurrency, cloud; Rust: performa dan memory safety) tetapi bukan pengganti universal dan bukan keharusan bagi semua developer. Relational database tetap fondasi aplikasi bisnis; vector search relevan untuk RAG. Docker membuat lingkungan konsisten, Kubernetes tidak wajib untuk semua aplikasi. AI bukan hanya model yang makin pintar, tetapi integrasi yang aman dan berguna. Developer tetap bertanggung jawab memeriksa hasil AI. Tren berubah; konsep di balik teknologi lebih penting.',
  },
  {
    id: 'ct1', section: 'part3', type: 'cards', compact: true, cols: 3, title: 'Choosing the Right Technology',
    subtitle: 'One technology. Different business needs. Contoh pilihan stack (ilustrasi, bukan standar wajib).',
    cards: [
      { tag: 'UMKM', title: 'Simple & Cost Efficient', items: ['Frontend: HTML, Bootstrap, React', 'Backend: PHP, Laravel, Node.js', 'Database: MySQL, PostgreSQL', 'CMS: WordPress', 'Hosting: Shared Hosting, VPS', 'Automation: n8n', 'AI: AI API'] },
      { tag: 'STARTUP', title: 'Fast & Scalable', items: ['Frontend: React, Next.js', 'Language: TypeScript, Python', 'Backend: Node.js, NestJS, Go', 'Database: PostgreSQL', 'Cache: Redis', 'Infra: Docker, Cloud, PaaS', 'AI: LLM API, RAG, AI Agents', 'Automation: n8n, CI/CD'] },
      { tag: 'ENTERPRISE', title: 'Reliable & Secure', items: ['Frontend: React, Angular, Next.js', 'Language: Java, C#, Go, Rust, Python', 'Backend: Spring Boot, .NET, Go', 'Database: PostgreSQL, Oracle, SQL Server', 'Messaging: Kafka, RabbitMQ', 'Infra: Kubernetes, AWS, Azure, GCP', 'DevOps: Terraform, CI/CD', 'Security: IAM, Zero Trust, SIEM', 'AI: Private AI, RAG, AI Governance'] },
    ],
    message: '**Technology follows business needs.** UMKM tidak butuh teknologi paling kompleks; startup tidak perlu arsitektur rumit sebelum kebutuhannya muncul.',
    notes: 'Gunakan contoh dekat audiens: toko kecil, startup aplikasi pemesanan, sistem perbankan. Jangan menggambarkan microservices atau Kubernetes sebagai kewajiban bagi startup maupun enterprise. Transisi dari slide sebelumnya: apakah semua perusahaan harus menggunakan teknologi yang sama? Tentu tidak.',
  },
  {
    id: 'ct2', section: 'part3', type: 'cards', compact: true, cols: 3, title: 'Choosing the Right Technology: Kebutuhan & Perbandingan',
    subtitle: 'UMKM — SIMPLE · STARTUP — SCALABLE · ENTERPRISE — RELIABLE',
    cards: [
      { tag: 'UMKM', title: 'Simple', items: ['Prioritas: biaya & kemudahan', 'Tim: kecil / terbatas', 'Arsitektur awal: sederhana', 'Infrastruktur: shared hosting / VPS', 'Tantangan: efisiensi', 'Contoh: company profile, e-commerce sederhana, POS, inventory'] },
      { tag: 'STARTUP', title: 'Scalable', items: ['Prioritas: kecepatan & pertumbuhan', 'Tim: bertumbuh', 'Arsitektur awal: modular dan berkembang', 'Infrastruktur: cloud / PaaS', 'Tantangan: product-market fit & scale', 'Contoh: SaaS, fintech, marketplace, edutech, AI apps'] },
      { tag: 'ENTERPRISE', title: 'Reliable', items: ['Prioritas: reliability & governance', 'Tim: multi-team / spesialis', 'Arsitektur awal: terintegrasi dan terkelola', 'Infrastruktur: cloud / hybrid', 'Tantangan: security, integration & compliance', 'Contoh: banking, ERP, supply chain'] },
    ],
    message: 'Ukuran perusahaan bukan aturan mutlak. UMKM bisa memakai Go, startup bisa memakai Laravel, enterprise tetap bisa memakai PHP. **Yang menentukan: masalah, sistem, tim, biaya, dan rencana pertumbuhan.**',
    notes: 'UMKM bukan berarti selalu sederhana, enterprise bukan berarti harus selalu memakai teknologi paling baru. Arsitektur dapat berkembang seiring kebutuhan. Transisi: setiap skala bisnis punya kebutuhan berbeda, bahkan untuk aplikasi yang sama bahasanya bisa berbeda. Sekarang fokus ke bahasa pemrograman.',
  },
  {
    id: 'pl1', section: 'part3', type: 'cards', compact: true, cols: 4, title: 'Technologies on the Rise',
    subtitle: 'Different strengths. Different use cases. Kurasi contoh, bukan ranking resmi.',
    cards: [
      { tag: 'LANGUAGE', title: 'TypeScript', items: ['Static typing di atas JavaScript', 'Menjaga konsistensi codebase', 'Cocok untuk aplikasi & tim besar', 'Frontend, backend API, full-stack'] },
      { tag: 'AI', title: 'Python', items: ['Sintaks mudah dibaca', 'Ekosistem kuat untuk data science & ML', 'Banyak dipakai di AI & automation', 'AI/ML, data processing, API'] },
      { tag: 'FRONTEND', title: 'React · Next.js · Svelte', items: ['React: library untuk user interface', 'Next.js: framework berbasis React', 'Svelte: reactive web development', 'Web app dan website modern'] },
      { tag: 'BACKEND', title: 'Go · Rust', items: ['Go: sederhana, concurrency kuat, cloud & microservices', 'Rust: performa tinggi & memory safety', 'API services dan infrastructure tools', 'Systems programming'] },
    ],
    message: '**Programming languages are tools, not the destination.** Go dan Rust menarik, tetapi bukan pengganti universal dan bukan keharusan bagi semua developer.',
    notes: 'Jangan membuat perbandingan seolah ada satu bahasa paling unggul. Go bukan otomatis lebih baik daripada Node.js, Java, atau PHP. Rust punya kurva belajar lebih menantang dan tidak semua aplikasi web/bisnis membutuhkannya. Aplikasi e-commerce dapat dibangun dengan beberapa kombinasi stack berbeda. Jembatan ke materi AI Coding Agent: proses membangun software sendiri sedang berubah karena AI.',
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
    id: '20', section: 'part4', type: 'cards', title: 'Skills That Matter in the Future', cols: 4, compact: true,
    cards: [
      { tag: 'HUMAN', title: 'Critical Thinking' }, { tag: 'HUMAN', title: 'Problem Solving' },
      { tag: 'HUMAN', title: 'Creativity' }, { tag: 'HUMAN', title: 'Communication' },
      { tag: 'HUMAN', title: 'Adaptability' }, { tag: 'HUMAN', title: 'Collaboration' },
      { tag: 'TECH', title: 'AI Literacy' }, { tag: 'TECH', title: 'Digital Literacy' },
      { tag: 'TECH', title: 'Programming & Technical Skills' }, { tag: 'TECH', title: 'Data Literacy' },
      { tag: 'TECH', title: 'Cybersecurity Awareness' },
    ],
    message: 'Menguasai satu software saja tidak cukup. Seseorang harus mampu **memahami masalah, memilih solusi, mengevaluasi hasil, dan terus beradaptasi**.',
    notes: 'Hubungkan skill ini dengan kebutuhan industri dan pentingnya fundamental.',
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
    id: '22', section: 'closing', type: 'closing', title: 'The Future Starts With Us',
    headline: "DON'T JUST FOLLOW TECHNOLOGY.|LEARN TO ADAPT. LEARN TO CREATE.",
    points: [
      'Guru: gunakan teknologi untuk meningkatkan kualitas pembelajaran.',
      'Tenaga kependidikan: gunakan teknologi untuk meningkatkan efisiensi dan kualitas layanan.',
      'Siswa: jadikan teknologi sebagai bekal untuk memahami dan menghadapi kebutuhan industri.',
    ],
    statement: 'Jangan hanya mengajarkan apa yang dibutuhkan industri hari ini. Mari kita persiapkan siswa agar mampu menghadapi industri masa depan.',
    closingLine: 'Thank You! Teaching Factory · SMK Negeri 2 Pekanbaru',
    finale: 'We are not just witnessing the future. We are building it, one technology at a time.',
    notes: 'Bacakan closing statement, lalu tutup dengan kalimat penutup.',
  },
];
