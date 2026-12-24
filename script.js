/* =====================================================
   DATA
   - Tambah/ubah proyek di array `projects`.
   - `featured: true` = tampil besar di bagian Proyek Unggulan.
   - `images` = daftar foto. Foto pertama jadi sampul kartu.
   - `type` dipakai filter: iot, ai, web, mobile, game.
   - `kategori` dipakai filter baris pertama di Arsip: "Kuliah", "SMK",
     "Magang", dst. Kategori baru otomatis jadi tombol baru.
   - Proyek dengan `images: []` TIDAK ditampilkan. Begitu fotonya
     ditambahkan (misalnya gallery("nama-folder", 3)), proyek itu
     otomatis muncul di Arsip.
===================================================== */

// Membuat daftar foto "assets/<folder>/01.jpg" s.d. jumlah n.
// `first` = nomor foto yang mau dijadikan sampul.
function gallery(folder, n, first = 1, skip = []) {
    const list = [];
    for (let i = 1; i <= n; i++) {
        if (!skip.includes(i)) list.push(`assets/${folder}/${String(i).padStart(2, "0")}.jpg`);
    }
    const cover = `assets/${folder}/${String(first).padStart(2, "0")}.jpg`;
    return [cover, ...list.filter(src => src !== cover)];
}

const projects = [
    /* ---------------- UNGGULAN ---------------- */
    {
        title: "SENTRA — Sistem Evakuasi Cerdas",
        kategori: "Kuliah",
        label: "Kuliah · IoT · AI",
        year: "2025–2026",
        type: ["iot", "ai"],
        featured: true,
        badge: "🏆 Juara 3 · IoT Elektro Expo 2026",
        images: gallery("sentra", 3, 1),
        description: "Sistem peringatan dan pemandu evakuasi untuk gedung bertingkat. Sensor mendeteksi kondisi berbahaya, sistem menghitung tingkat risiko, lalu menunjukkan rute keluar teraman melalui lampu dan rambu tanpa memerlukan aplikasi ponsel.",
        technologies: ["ESP32", "C++", "MQTT", "Fuzzy Logic", "A*", "NE555", "CD4017BE"],
        details: [
            "Membaca lima sensor (MQ2, MQ7, MQ135, AHT20, BMP280) melalui mikrokontroler ESP32.",
            "Menghitung skor risiko dengan Fuzzy Logic dan menentukan rute evakuasi teraman dengan algoritma A*.",
            "Menunjukkan arah evakuasi melalui lampu berjalan (NE555 dan CD4017BE) serta rambu keluar adaptif.",
            "Tetap mengambil keputusan secara lokal ketika koneksi MQTT terputus, dan menampilkan denah serta peta risiko gedung pada dasbor web.",
            "Meraih Juara 3 bidang Internet of Things pada Elektro Expo 2026, Politeknik Negeri Semarang."
        ]
    },
    {
        title: "SafeHike — Keselamatan Pendaki",
        kategori: "Kuliah",
        label: "Kuliah · IoT",
        year: "2025",
        type: ["iot"],
        featured: true,
        badge: "🏆 Juara 3 · Desain Inovasi IoT 2025",
        images: gallery("safehike", 3, 2),
        description: "Sistem pemantau keselamatan pendaki di area tanpa sinyal seluler. Perangkat yang dibawa pendaki mengirimkan posisi dan sinyal darurat ke pos pemantauan sehingga petugas dapat segera bertindak.",
        technologies: ["ESP32-C3", "LoRa SX1276", "ESP-NOW", "GPS NEO-6M", "GSM", "Solar"],
        details: [
            "Terdiri atas tiga unit perangkat: unit ketua, unit anggota, dan unit stasioner bertenaga surya.",
            "Memantau jarak antarpendaki melalui kekuatan sinyal (RSSI) ESP-NOW.",
            "Menggunakan LoRa untuk komunikasi jarak jauh di area tanpa sinyal, kemudian meneruskan data melalui jaringan GSM.",
            "Menyediakan sinyal darurat (SOS) tiga tingkat dengan target respons paling lama 10 detik.",
            "Mencatat titik lintasan secara otomatis pada dasbor peta berbasis OpenStreetMap."
        ]
    },
    {
        title: "Deteksi Kebocoran Pipa Air",
        kategori: "Pengabdian",
        label: "Pengabdian · IoT · Riset",
        year: "2025",
        type: ["iot", "ai"],
        featured: true,
        badge: "© Hak Cipta DJKI 2025 · Publikasi",
        images: gallery("pipa", 3, 2),
        description: "Purwarupa sistem untuk menemukan lokasi kebocoran pada pipa distribusi air. Sensor di beberapa titik pipa membandingkan laju aliran, menunjukkan bagian yang bocor, dan memutus pompa secara otomatis.",
        technologies: ["ESP32", "MQTT", "Multi-node", "Flow Sensor", "Dashboard"],
        details: [
            "Memasang sensor aliran pada empat titik yang terhubung ke ESP32.",
            "Mengirimkan data secara langsung melalui protokol MQTT ke antarmuka web berbasis PHP.",
            "Berhasil menentukan lokasi kebocoran pada 13 skenario simulasi dan memutus pompa dalam 1–2 detik pada pengujian skala kecil.",
            "Terdaftar sebagai Hak Cipta Program Komputer DJKI (2025) dan dipublikasikan di Majalah Ilmiah Teknologi Elektro."
        ]
    },
    {
        title: "Air Quality Control",
        kategori: "Pengabdian",
        label: "Pengabdian · IoT · Data",
        year: "2025–2026",
        type: ["iot", "ai", "web"],
        featured: true,
        badge: "© Hak Cipta DJKI 2026 · Publikasi",
        images: gallery("airquality", 5, 3),
        description: "Alat pemantau kualitas udara untuk kawasan industri di Karawang. Alat mengukur partikel debu dan kondisi udara, lalu menyajikan hasilnya pada dasbor web agar mudah dipantau.",
        technologies: ["IoT", "PM2.5 Sensor", "MQTT", "Machine Learning", "Dashboard"],
        details: [
            "Mengukur PM1.0, PM2.5, PM10, suhu, kelembapan, dan tekanan udara.",
            "Mencatat dan memvisualisasikan data pengukuran pada situs web.",
            "Didukung penelitian korelasi data polutan dan kasus ISPA di Karawang tahun 2023; SO₂ dengan jeda satu bulan menunjukkan korelasi terkuat (r = 0,635).",
            "Sistem akuisisi datanya terdaftar sebagai Hak Cipta DJKI (2026)."
        ]
    },

    /* ---------------- KULIAH ---------------- */
    {
        title: "Dashboard Retensi Pelanggan Kafe",
        kategori: "Kuliah",
        label: "Kuliah · Data",
        year: "2026",
        type: ["ai", "web"],
        images: gallery("kafe", 3),
        description: "Dasbor analisis data untuk membantu pengelola kafe mengenali pelanggan yang mulai jarang berkunjung dan menentukan promosi yang tepat untuk menarik mereka kembali.",
        technologies: ["Data Analytics", "Dashboard", "Web"],
        details: [
            "Menampilkan ringkasan jumlah pelanggan, nilai penjualan, dan pelanggan yang berisiko berhenti berkunjung.",
            "Membandingkan kinerja setiap kategori menu.",
            "Memberikan rekomendasi promosi untuk tiap kelompok pelanggan."
        ]
    },
    {
        title: "Dashboard Sales & Pipeline",
        kategori: "Kuliah",
        label: "Kuliah · Web · Data",
        year: "2026",
        type: ["web", "ai"],
        images: gallery("sales", 3, 2),
        description: "Sistem berbasis web untuk membantu tim penjualan mencatat peluang proyek, memantau perkembangan setiap penawaran, dan mengevaluasi pencapaian target.",
        technologies: ["Web", "Dashboard", "Data Visualization"],
        details: [
            "Mengelola daftar peluang proyek beserta statusnya.",
            "Menampilkan ringkasan nilai penawaran dan pesanan pembelian.",
            "Menyajikan grafik untuk menganalisis kinerja penjualan."
        ]
    },
    {
        title: "Game Edukasi Bangun Ruang",
        kategori: "Kuliah",
        label: "Kuliah · Web · Edukasi",
        year: "2026",
        type: ["web", "game"],
        images: gallery("gamesd", 5),
        description: "Gim berbasis web untuk membantu siswa sekolah dasar mengenali bangun ruang melalui peta petualangan, kuis mencocokkan benda, dan penghargaan berupa bintang.",
        technologies: ["HTML", "CSS", "JavaScript", "Game Design"],
        details: [
            "Menyediakan level sesuai jenjang kelas.",
            "Mengajak siswa mencocokkan benda sehari-hari dengan bentuk bangun ruang.",
            "Memberikan bintang setiap kali level diselesaikan untuk menjaga motivasi belajar."
        ]
    },
    {
        title: "TelesandiKu — Sistem Akademik",
        kategori: "Kuliah",
        label: "Kuliah · Web",
        year: "2025",
        type: ["web"],
        images: gallery("universitas", 39, 1, [10]),
        description: "Sistem informasi akademik berbasis web untuk mengelola data mahasiswa, dosen, mata kuliah, Kartu Rencana Studi (KRS), tugas, nilai, dan penerimaan mahasiswa baru.",
        technologies: ["PHP", "MySQL", "Bootstrap", "JavaScript"],
        details: [
            "Menyajikan rekapitulasi data pada dasbor admin.",
            "Menyediakan pengelolaan mata kuliah, KRS, tugas, dan nilai.",
            "Menyediakan modul Penerimaan Mahasiswa Baru (PMB)."
        ]
    },
    {
        title: "Smart Sitting Monitor",
        kategori: "Kuliah",
        label: "Kuliah · IoT",
        year: "2025",
        type: ["iot"],
        images: [],
        description: "Kursi pintar berbasis ESP32 untuk memantau postur dan kebiasaan duduk. Sensor load cell mengukur sebaran beban, lalu dasbor web menampilkan status postur dan lama duduk pengguna.",
        technologies: ["ESP32", "Load Cell", "Dasbor Web"],
        details: [
            "Mengukur sebaran beban melalui empat load cell pada dudukan.",
            "Memantau dukungan punggung melalui tiga sensor pada sandaran.",
            "Menampilkan status postur, lama duduk, dan total beban pada dasbor web."
        ]
    },
    {
        title: "Photobooth Interaktif",
        kategori: "Kuliah",
        label: "Kuliah · Computer Vision",
        year: "2025",
        type: ["ai"],
        images: [],
        description: "Aplikasi photobooth berbasis Python yang memotret secara otomatis ketika kamera mengenali gerakan mencubit jari.",
        technologies: ["Python", "OpenCV", "MediaPipe", "Arduino"],
        details: [
            "OpenCV untuk memproses frame kamera.",
            "MediaPipe melacak tangan dan mendeteksi gesture pinch sebagai pemicu foto.",
            "Terintegrasi dengan Arduino dan tema visual."
        ]
    },
    {
        title: "Air Filtration Dashboard",
        kategori: "Kuliah",
        label: "Kuliah · IoT",
        year: "2025",
        type: ["iot", "web"],
        images: [],
        description: "Dasbor untuk memantau kualitas udara pada sistem penyaring dan mengatur kecepatan kipasnya.",
        technologies: ["ESP32", "MQTT", "Dashboard"],
        details: [
            "Pemantauan PM dan VOC secara real-time.",
            "Monitoring suhu, kelembapan, dan status sistem.",
            "Kontrol kecepatan kipas dan aromaterapi dari dashboard."
        ]
    },
    {
        title: "ESP32-CAM Relay System",
        kategori: "Kuliah",
        label: "Kuliah · IoT",
        year: "2025",
        type: ["iot", "web"],
        images: [],
        description: "Sistem pengendali sakelar listrik (relay) melalui peramban dengan ESP32-CAM, disertai pemantauan arus beban.",
        technologies: ["ESP32-CAM", "Relay", "ACS712"],
        details: [
            "Switching relay langsung dari antarmuka web.",
            "Monitoring status relay dan arus beban dengan ACS712.",
            "Buzzer sebagai umpan balik audio."
        ]
    },
    {
        title: "Canting Elektrik",
        kategori: "Kuliah",
        label: "Kuliah · Embedded",
        year: "2025",
        type: ["iot"],
        images: [],
        description: "Gagasan canting batik elektrik dengan pengendalian suhu agar malam tetap stabil saat membatik.",
        technologies: ["Arduino", "Control System", "Embedded"],
        details: [
            "Dikembangkan sebagai gagasan PKM Karsa Cipta.",
            "Fokus pada stabilisasi temperatur malam batik."
        ]
    },
    {
        title: "Biogas Monitoring",
        kategori: "Lomba",
        label: "Lomba · IoT",
        year: "2024",
        type: ["iot"],
        images: [],
        description: "Sistem pemantau gas hasil sampah organik untuk bahan bakar kompor, dengan pengaman otomatis saat terjadi kebocoran.",
        technologies: ["ESP32", "Gas Sensor", "IoT Safety"],
        details: [
            "Memantau kadar gas hasil fermentasi sampah organik.",
            "Peringatan dan pengaman otomatis saat terdeteksi kebocoran.",
            "Semifinalis Technocorner 2024, Universitas Gadjah Mada."
        ]
    },
    {
        title: "Waybro NeuroBand",
        kategori: "Kuliah",
        label: "Kuliah · Inovasi",
        year: "2025",
        type: ["ai"],
        images: [],
        description: "Konsep perangkat sandang neuro-interface yang dikembangkan bersama tim Cerebro.",
        technologies: ["Wearable", "IoT", "Neurotechnology"],
        details: [
            "Kolaborasi bersama tim Cerebro.",
            "Menggabungkan wearable dengan pemrosesan sistem cerdas."
        ]
    },
    {
        title: "JavaFX AppTransaksi",
        kategori: "Kuliah",
        label: "Kuliah · Desktop",
        year: "2025",
        type: ["mobile"],
        images: [],
        description: "Aplikasi desktop berbasis JavaFX untuk mencatat dan mengelola transaksi dengan basis data MySQL.",
        technologies: ["Java", "JavaFX", "Maven", "MySQL"],
        details: [
            "Antarmuka desktop dengan JavaFX.",
            "Manajemen dependensi Maven pada JDK 21.",
            "Pencatatan transaksi ke MySQL."
        ]
    },
    {
        title: "Wedding Vendor System",
        kategori: "Kuliah",
        label: "Kuliah · System Design",
        year: "2025",
        type: ["mobile"],
        images: [],
        description: "Sistem informasi yang menghubungkan vendor pernikahan, tenaga penjual, pembeli, dan admin.",
        technologies: ["Java", "Database", "UI/UX"],
        details: [
            "Peran Vendor, Sales, Pembeli, dan Admin.",
            "Alur komunikasi pembeli dan sales.",
            "Kategori layanan venue, makeup, dan catering."
        ]
    },

    /* ---------------- SMK ---------------- */
    {
        title: "Neuronworks — Belajar Pentaho",
        kategori: "SMK",
        label: "SMK · Web",
        year: "2021–2024",
        type: ["web", "ai"],
        images: gallery("pentaho", 20),
        description: "Situs web pembelajaran dasar Pentaho, yaitu perangkat lunak pengolahan dan analisis data. Pengguna dapat mempelajari materi, mengikuti studi kasus, dan menguji pemahaman melalui kuis.",
        technologies: ["PHP", "MySQL", "HTML", "CSS", "Pentaho"],
        details: [
            "Menyajikan pengenalan Pentaho dan konsep ETL (ekstraksi, transformasi, dan pemuatan data).",
            "Menyediakan panduan pemasangan dan studi kasus langkah demi langkah.",
            "Menyediakan kuis berbatas waktu beserta halaman hasil."
        ]
    },
    {
        title: "Digital Health — Booking Dokter",
        kategori: "SMK",
        label: "SMK · Web",
        year: "2021–2024",
        type: ["web"],
        images: gallery("kesehatan", 20),
        description: "Situs web layanan kesehatan agar pasien dapat memilih dokter dan membuat janji temu secara daring, sementara admin mengelola persetujuan jadwal.",
        technologies: ["PHP", "MySQL", "Bootstrap"],
        details: [
            "Menyediakan pendaftaran dan masuk akun pasien.",
            "Menampilkan daftar dokter dan formulir pemesanan jadwal.",
            "Menyediakan dasbor untuk menyetujui atau menolak janji temu."
        ]
    },
    {
        title: "O Dry — Kasir Laundry",
        kategori: "SMK",
        label: "SMK · Web",
        year: "2021–2024",
        type: ["web"],
        images: gallery("laundry", 17),
        description: "Aplikasi kasir berbasis web untuk usaha penatu (laundry), mulai dari pencatatan pelanggan dan paket layanan hingga pencetakan nota.",
        technologies: ["PHP", "MySQL", "Bootstrap"],
        details: [
            "Mengelola data pelanggan, paket, dan gerai.",
            "Mencatat transaksi beserta biaya tambahan.",
            "Mencetak nota dan menampilkan rekapitulasi transaksi."
        ]
    },
    {
        title: "Website Buku Tamu",
        kategori: "SMK",
        label: "SMK · Web",
        year: "2021–2024",
        type: ["web"],
        images: gallery("bukutamu", 11, 5),
        description: "Sistem buku tamu digital untuk perusahaan yang mencatat kunjungan, foto tamu, serta waktu kedatangan dan kepulangan.",
        technologies: ["PHP", "MySQL", "JavaScript", "Webcam"],
        details: [
            "Menyimpan data dan foto pengunjung melalui kamera web.",
            "Mencatat waktu masuk dan keluar tamu.",
            "Mencetak laporan kunjungan bulanan."
        ]
    },
    {
        title: "Booking Lab — Sistem Kelas",
        kategori: "SMK",
        label: "SMK · Web",
        year: "2021–2024",
        type: ["web"],
        images: gallery("sistemkelas", 4, 4),
        description: "Sistem peminjaman laboratorium berbasis web untuk melihat jadwal yang tersedia, memesan ruangan, dan mencatat peminjaman inventaris.",
        technologies: ["PHP", "MySQL", "JavaScript"],
        details: [
            "Menampilkan ketersediaan laboratorium per jam.",
            "Menyediakan formulir pemesanan ruangan dan riwayat peminjaman.",
            "Menyajikan denah serta informasi kapasitas ruangan."
        ]
    },
    {
        title: "SUJAR — Belajar Luar Angkasa",
        kategori: "SMK",
        label: "SMK · Web",
        year: "2021–2024",
        type: ["web"],
        images: gallery("sujar", 8, 3),
        description: "Situs web pembelajaran tentang luar angkasa yang menyajikan materi video dan kuis bagi pengguna terdaftar.",
        technologies: ["HTML", "CSS", "JavaScript", "PHP"],
        details: [
            "Menyediakan pendaftaran dan masuk akun.",
            "Menyajikan pencarian materi berbentuk video.",
            "Menyediakan kuis dengan penghitung waktu dan skor."
        ]
    },
    {
        title: "Game Pixel Petualangan",
        kategori: "SMK",
        label: "SMK · Game",
        year: "2021–2024",
        type: ["game"],
        images: gallery("gamepixel", 6, 2),
        description: "Gim petualangan dua dimensi bergaya pixel art yang dibuat dengan Unity, dengan fitur penyimpanan permainan dan pengaturan suara.",
        technologies: ["Unity", "C#", "Pixel Art"],
        details: [
            "Menyediakan menu permainan baru, muat permainan, dan pengaturan.",
            "Menghadirkan level dengan karakter, indikator nyawa, dan rintangan.",
            "Menyediakan pengaturan musik serta efek suara."
        ]
    },
    {
        title: "Website Absensi",
        kategori: "SMK",
        label: "SMK · Web",
        year: "2021–2024",
        type: ["web"],
        images: [],
        description: "Sistem absensi berbasis web untuk mencatat kehadiran dan menyusun rekapitulasinya.",
        technologies: ["PHP", "MySQL"],
        details: ["User login dan mengisi kehadiran.", "Admin melihat rekap, membuat akun, dan ekspor laporan."]
    },
    {
        title: "Website Stok Barang",
        kategori: "SMK",
        label: "SMK · Web",
        year: "2021–2024",
        type: ["web"],
        images: [],
        description: "Sistem berbasis web untuk mencatat barang masuk, barang keluar, dan laporan persediaan.",
        technologies: ["PHP", "MySQL"],
        details: ["CRUD data barang dan supplier.", "Transaksi barang masuk/keluar dan laporan."]
    },
    {
        title: "Pengelolaan Barang — Ionic",
        kategori: "SMK",
        label: "SMK · Mobile",
        year: "2021–2024",
        type: ["mobile"],
        images: [],
        description: "Aplikasi seluler berbasis Ionic untuk mengelola data inventaris barang.",
        technologies: ["Ionic", "Mobile"],
        details: ["Daftar, tambah, ubah, dan hapus data barang."]
    },
    {
        title: "Buku Tamu — Ionic",
        kategori: "Magang",
        label: "Magang · Mobile",
        year: "2023",
        type: ["mobile"],
        images: [],
        description: "Aplikasi buku tamu digital yang dibuat saat magang di PT Pipe Industri untuk mencatat kedatangan tamu.",
        technologies: ["Ionic V6", "HTML", "CSS", "JavaScript"],
        details: ["Registrasi kedatangan tamu secara digital.", "Perancangan database sistem buku tamu."]
    }
];

const awards = [
    {
        rank: "Juara 3",
        year: "2026",
        title: "IoT Elektro Expo 2026",
        org: "Politeknik Negeri Semarang",
        desc: "Mengajukan SENTRA, sistem pemandu evakuasi gedung yang menentukan rute keluar teraman berdasarkan pembacaan lima sensor.",
        photos: gallery("juara-sentra", 4, 3)
    },
    {
        rank: "Juara 3",
        year: "2025",
        title: "Desain Inovasi Produk IoT 2025",
        org: "Politeknik Negeri Semarang",
        desc: "Mengajukan purwarupa generasi kedua alat mitigasi bencana yang menggunakan jaringan LoRa dan ESP-NOW serta bertenaga surya.",
        photos: gallery("juara-desain", 3, 3)
    },
    {
        rank: "Semifinalis",
        year: "2025",
        title: "RIC ERIC 2025",
        org: "Universitas Negeri Jakarta",
        desc: "Mengajukan SafeHike, sistem pemantau keselamatan pendaki di area tanpa sinyal dengan sinyal darurat tiga tingkat.",
        photos: []
    },
    {
        rank: "Semifinalis",
        year: "2024",
        title: "Technocorner 2024",
        org: "Universitas Gadjah Mada",
        desc: "Mengajukan sistem pemantau biogas dari sampah organik yang dilengkapi pengaman kebocoran.",
        photos: []
    }
];

const recognitions = [
    { type: "Hak Cipta · 2025", file: "pipa", title: "Sistem Deteksi Kebocoran Pipa Distribusi Air", note: "Program Komputer · DJKI No. 001033288" },
    { type: "Hak Cipta · 2026", file: "udara", title: "Sistem Akuisisi dan Pencatatan Data Kualitas Udara Berbasis IoT di Karawang", note: "Program Komputer · DJKI No. 001543101" },
    { type: "Hak Cipta · 2026", file: "modul", title: "Kumpulan Modul KARISMA PPK HIMATRONIKA-AI", note: "Modul · DJKI No. 001458511" },
    { type: "Jurnal · 2026", pub: "pipa", doi: "10.24843/MITE.2026.v25i01.P03", title: "Sistem Deteksi Lokasi Kebocoran Pipa Distribusi Air Menggunakan Analisis Pola Aliran Multi-Node Berbasis Protokol MQTT", note: "Majalah Ilmiah Teknologi Elektro, Vol. 25 No. 1 (Jan–Jun 2026)" },
    { type: "Jurnal · 2026", pub: "udara", title: "Analisis Korelasi Temporal Polutan Udara dan Kasus ISPA di Kabupaten Karawang Tahun 2023", note: "Jurnal Sosial dan Teknologi (SOSTECH), 6(7), Juli 2026, hlm. 2505–2513" }
];

/* =====================================================
   HELPERS
===================================================== */
const $ = (sel, root = document) => root.querySelector(sel);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const pad = n => String(n).padStart(2, "0");
const tags = (list, max = list.length) => list.slice(0, max).map(t => `<span class="tag">${esc(t)}</span>`).join("");

// Hanya proyek yang sudah punya foto yang ditampilkan.
const visible = projects.filter(p => p.images.length > 0);
const featured = visible.filter(p => p.featured);
const archive = visible.filter(p => !p.featured);

/* =====================================================
   KARYA TERPILIH
===================================================== */
function renderFeatured() {
    const list = $("#featuredList");
    list.innerHTML = featured.map((p, i) => `
        <article class="feature" data-index="${projects.indexOf(p)}">
            <div class="feature-body">
                <p class="feature-num">${pad(i + 1)} / ${pad(featured.length)} · ${esc(p.label)} · ${esc(p.year)}</p>
                <span class="badge">${esc(p.badge)}</span>
                <h3>${esc(p.title)}</h3>
                <p class="desc">${esc(p.description)}</p>
                <ul class="feature-points">${p.details.slice(0, 3).map(d => `<li>${esc(d)}</li>`).join("")}</ul>
                <div class="tags">${tags(p.technologies, 6)}</div>
                <button class="btn btn-ghost" type="button" data-open>Lihat detail &amp; foto →</button>
            </div>
            <div class="feature-media">
                <div class="feature-main" data-open>
                    <img src="${p.images[0]}" alt="${esc(p.title)}" loading="lazy">
                </div>
                ${p.images.length > 1 ? `
                <div class="feature-thumbs">
                    ${p.images.slice(0, 5).map((src, j) => `
                        <button type="button" class="${j === 0 ? "active" : ""}" data-src="${src}" aria-label="Foto ${j + 1}">
                            <img src="${src}" alt="" loading="lazy">
                        </button>`).join("")}
                </div>` : ""}
            </div>
        </article>
    `).join("");

    list.addEventListener("click", e => {
        const article = e.target.closest(".feature");
        if (!article) return;
        const thumb = e.target.closest(".feature-thumbs button");
        const mainImg = article.querySelector(".feature-main img");
        if (thumb) {
            mainImg.src = thumb.dataset.src;
            article.querySelectorAll(".feature-thumbs button").forEach(b => b.classList.toggle("active", b === thumb));
            return;
        }
        if (e.target.closest("[data-open]")) {
            const p = projects[article.dataset.index];
            openModal(projects.indexOf(p), Math.max(0, p.images.indexOf(mainImg.getAttribute("src"))));
        }
    });
}

/* =====================================================
   ARSIP
===================================================== */
const FILTERS = [
    { key: "all", label: "Semua" },
    { key: "web", label: "Web" },
    { key: "ai", label: "Data & AI" },
    { key: "iot", label: "IoT" },
    { key: "mobile", label: "Mobile & Desktop" },
    { key: "game", label: "Gim" }
];
let activeFilter = "all";
let activeKategori = "all";

const inKategori = () => archive.filter(p => activeKategori === "all" || p.kategori === activeKategori);

function renderFilters() {
    const btn = (attr, key, label, active) =>
        `<button class="filter ${active ? "active" : ""}" type="button" data-${attr}="${key}">${esc(label)}</button>`;

    const kategori = [...new Set(archive.map(p => p.kategori))];
    $("#katFilters").innerHTML = [["all", "Semua jenjang"], ...kategori.map(k => [k, k])]
        .map(([k, label]) => btn("kategori", k, label, k === activeKategori))
        .join("");

    const list = inKategori();
    $("#filters").innerHTML = FILTERS
        .filter(f => f.key === "all" || list.some(p => p.type.includes(f.key)))
        .map(f => btn("filter", f.key, f.label, f.key === activeFilter))
        .join("");
}

function renderGrid() {
    const list = inKategori().filter(p => activeFilter === "all" || p.type.includes(activeFilter));
    const track = $("#projectGrid");
    track.innerHTML = list.map(p => `
        <button class="card" type="button" data-index="${projects.indexOf(p)}">
            <div class="card-img">
                <img src="${p.images[0]}" alt="${esc(p.title)}" loading="lazy">
                ${p.images.length > 1 ? `<span class="count">${p.images.length} foto</span>` : ""}
            </div>
            <div class="card-body">
                <span class="card-meta">${esc(p.label)} · ${esc(p.year)}</span>
                <h3>${esc(p.title)}</h3>
                <p>${esc(p.description)}</p>
                <div class="tags">${tags(p.technologies, 3)}</div>
            </div>
        </button>
    `).join("");
    track.scrollLeft = 0;
}

$("#filters").addEventListener("click", e => {
    const btn = e.target.closest(".filter");
    if (!btn) return;
    activeFilter = btn.dataset.filter;
    renderFilters();
    renderGrid();
});

$("#katFilters").addEventListener("click", e => {
    const btn = e.target.closest(".filter");
    if (!btn) return;
    activeKategori = btn.dataset.kategori;
    activeFilter = "all";
    renderFilters();
    renderGrid();
});

$("#projectGrid").addEventListener("click", e => {
    const item = e.target.closest(".card");
    if (item) openModal(Number(item.dataset.index), 0);
});

/* =====================================================
   PRESTASI
===================================================== */
function renderAwards() {
    $("#awardsGrid").innerHTML = awards.map((a, i) => `
        <article class="award reveal ${a.photos.length ? "" : "small"}">
            ${a.photos.length ? `
            <div class="award-photos">
                ${a.photos.slice(0, 3).map(src => `<img src="${src}" alt="Dokumentasi ${esc(a.title)}" loading="lazy" data-award="${i}">`).join("")}
            </div>` : ""}
            <div class="award-body">
                <span class="badge ${a.rank === "Juara 3" ? "" : "cyan"}">${a.rank === "Juara 3" ? "🏆 " : ""}${esc(a.rank)}</span>
                <h3>${esc(a.title)}</h3>
                <span class="award-org">${esc(a.org)}</span>
                <p>${esc(a.desc)}</p>
            </div>
        </article>
    `).join("");

    $("#awardsGrid").addEventListener("click", e => {
        const img = e.target.closest("img[data-award]");
        if (!img) return;
        const a = awards[img.dataset.award];
        openGallery({
            title: a.title,
            meta: `${a.rank} · ${a.org}`,
            description: a.desc,
            images: a.photos,
            details: [],
            technologies: []
        }, a.photos.indexOf(img.getAttribute("src")));
    });

    $("#certList").innerHTML = recognitions.filter(r => r.file).map(r => `
        <a class="cert" href="assets/hki/${r.file}.pdf" target="_blank" rel="noopener">
            <img src="assets/hki/${r.file}.jpg" alt="Surat pencatatan ciptaan: ${esc(r.title)}" loading="lazy">
            <div>
                <span class="r-type">${esc(r.type)}</span>
                <strong>${esc(r.title)}</strong>
                <small>${esc(r.note)}</small>
                <span class="cert-link">Buka sertifikat (PDF) ↗</span>
            </div>
        </a>
    `).join("");

    // Publikasi: file PDF dan sampulnya ada di assets/publikasi/<pub>.pdf / .jpg
    $("#recogList").innerHTML = recognitions.filter(r => r.pub).map(r => `
        <article class="cert">
            <a href="assets/publikasi/${r.pub}.pdf" target="_blank" rel="noopener">
                <img src="assets/publikasi/${r.pub}.jpg" alt="Halaman pertama artikel: ${esc(r.title)}" loading="lazy">
            </a>
            <div>
                <span class="r-type">${esc(r.type)}</span>
                <strong>${esc(r.title)}</strong>
                <small>${esc(r.note)}</small>
                <span class="cert-actions">
                    <a class="cert-link" href="assets/publikasi/${r.pub}.pdf" target="_blank" rel="noopener">Baca artikel (PDF) ↗</a>
                    ${r.doi ? `<a class="cert-link" href="https://doi.org/${r.doi}" target="_blank" rel="noopener">DOI ↗</a>` : ""}
                </span>
            </div>
        </article>
    `).join("");
}

/* =====================================================
   CAROUSEL (geser kanan-kiri)
===================================================== */
function setupCarousel(track, prev, next, counter) {
    const step = () => {
        const item = track.firstElementChild;
        if (!item) return 0;
        const one = item.offsetWidth + parseFloat(getComputedStyle(track).columnGap || 0);
        // Geser sebanyak kartu yang terlihat penuh, minimal satu.
        return one * Math.max(1, Math.floor(track.clientWidth / one));
    };
    const update = () => {
        const max = track.scrollWidth - track.clientWidth - 2;
        prev.disabled = track.scrollLeft <= 2;
        next.disabled = track.scrollLeft >= max;
        if (counter) {
            const total = track.children.length;
            const i = track.scrollLeft >= max ? total : Math.round(track.scrollLeft / step()) + 1;
            counter.textContent = `${pad(i)} / ${pad(total)}`;
        }
    };
    prev.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
    next.addEventListener("click", () => track.scrollBy({ left: step(), behavior: "smooth" }));
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    new MutationObserver(update).observe(track, { childList: true });
    update();
}

/* =====================================================
   MODAL + GALERI
===================================================== */
const modal = $("#modal");
let current = null;
let imgIndex = 0;
let lastFocus = null;

function openModal(projectIndex, startImage = 0) {
    const p = projects[projectIndex];
    openGallery({ ...p, meta: `${p.label} · ${p.year}` }, startImage);
}

function openGallery(item, startImage = 0) {
    current = item;
    lastFocus = document.activeElement;

    $("#mMeta").textContent = item.meta;
    $("#mTitle").textContent = item.title;
    $("#mDesc").textContent = item.description;
    $("#mDetails").innerHTML = item.details.map(d => `<li>${esc(d)}</li>`).join("");
    $("#mTags").innerHTML = tags(item.technologies);
    $("#mThumbs").innerHTML = item.images.length > 1
        ? item.images.map((src, i) => `<button type="button" data-i="${i}" aria-label="Foto ${i + 1}"><img src="${src}" alt="" loading="lazy"></button>`).join("")
        : "";

    showImage(startImage);
    $(".modal-box").scrollTop = 0;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    $(".modal-close").focus();
}

function showImage(i) {
    const imgs = current.images;
    imgIndex = (i + imgs.length) % imgs.length;
    const img = $("#mImage");
    img.src = imgs[imgIndex];
    img.alt = `${current.title} — foto ${imgIndex + 1}`;
    const multi = imgs.length > 1;
    $("#galPrev").hidden = !multi;
    $("#galNext").hidden = !multi;
    $("#galCount").textContent = `${imgIndex + 1} / ${imgs.length}`;
    $("#galCount").hidden = !multi;
    document.querySelectorAll("#mThumbs button").forEach((b, j) => b.classList.toggle("active", j === imgIndex));
    const active = $("#mThumbs button.active");
    if (active) active.scrollIntoView({ block: "nearest", inline: "center" });
}

function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    if (lastFocus) lastFocus.focus();
}

modal.addEventListener("click", e => {
    if (e.target.closest("[data-close]")) closeModal();
    const t = e.target.closest("#mThumbs button");
    if (t) showImage(Number(t.dataset.i));
});
$("#galPrev").addEventListener("click", () => showImage(imgIndex - 1));
$("#galNext").addEventListener("click", () => showImage(imgIndex + 1));

document.addEventListener("keydown", e => {
    if (!modal.classList.contains("open")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") showImage(imgIndex - 1);
    if (e.key === "ArrowRight") showImage(imgIndex + 1);
});

// Geser (swipe) foto di HP
let touchX = null;
$("#mGallery").addEventListener("touchstart", e => { touchX = e.touches[0].clientX; }, { passive: true });
$("#mGallery").addEventListener("touchend", e => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) showImage(imgIndex + (dx < 0 ? 1 : -1));
    touchX = null;
});

/* =====================================================
   NAVBAR + ANIMASI SCROLL
===================================================== */
const nav = $("#nav");
const navLinks = $("#navLinks");
const navToggle = $("#navToggle");

window.addEventListener("scroll", () => nav.classList.toggle("scrolled", window.scrollY > 10), { passive: true });

navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
});
navLinks.addEventListener("click", e => {
    if (e.target.closest("a")) {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
    }
});

function observeReveals() {
    const els = document.querySelectorAll(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) {
        els.forEach(el => el.classList.add("in"));
        return;
    }
    const io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("in");
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    els.forEach(el => io.observe(el));
}

/* =====================================================
   INIT
===================================================== */
$("#statProjects").textContent = visible.length;
renderFeatured();
renderFilters();
renderGrid();
renderAwards();
setupCarousel($("#featuredList"), $("#featPrev"), $("#featNext"), $("#featCount"));
setupCarousel($("#projectGrid"), $("#archPrev"), $("#archNext"));
observeReveals();

/* Foto proyek tampil utuh; sisa bingkai diisi versi buram dari foto yang sama */
document.addEventListener("load", e => {
    const img = e.target;
    const box = img.tagName === "IMG" && img.closest(".feature-main, .card-img");
    if (box) box.style.setProperty("--ph", `url("${img.currentSrc}")`);
}, true);
