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
        description: "Sistem evakuasi darurat gedung bertingkat tanpa aplikasi ponsel. Fusi 5 sensor, skor risiko Fuzzy Logic, dan rute teraman real-time dengan algoritma A*.",
        technologies: ["ESP32", "C++", "MQTT", "Fuzzy Logic", "A*", "NE555", "CD4017BE"],
        details: [
            "Fusi 5 sensor (MQ2, MQ7, MQ135, AHT20, BMP280) pada node ESP32.",
            "Fuzzy Logic menghitung skor risiko, A* mencari rute evakuasi teraman secara real-time.",
            "Penunjuk arah dua lapis: running light (NE555 + CD4017BE) dan rambu exit adaptif.",
            "Keputusan lokal (fail-safe) saat koneksi MQTT terputus.",
            "Web dashboard dengan denah dan heatmap risiko gedung."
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
        description: "Ekosistem keselamatan pendakian untuk area tanpa sinyal, menggabungkan LoRa, ESP-NOW, GPS, GSM, dan dashboard peta OpenStreetMap.",
        technologies: ["ESP32-C3", "LoRa SX1276", "ESP-NOW", "GPS NEO-6M", "GSM", "Solar"],
        details: [
            "3 unit hardware: Captain Unit, Member Unit, dan Unit Stasioner bertenaga surya.",
            "Deteksi jarak antar pendaki memakai RSSI ESP-NOW.",
            "LoRa untuk komunikasi jarak jauh di area blank spot, diteruskan ke GSM.",
            "SOS tiga level dengan target respons ≤ 10 detik.",
            "Auto-checkpoint di dashboard berbasis OpenStreetMap. Semifinalis RIC ERIC UNJ 2025."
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
        description: "Mendeteksi lokasi kebocoran pipa distribusi air dari analisis pola aliran di beberapa node sensor yang terhubung lewat MQTT.",
        technologies: ["ESP32", "MQTT", "Multi-node", "Flow Sensor", "Dashboard"],
        details: [
            "Beberapa node sensor aliran dipasang di sepanjang jalur pipa.",
            "Data aliran dikirim real-time lewat protokol MQTT.",
            "Selisih pola aliran antar node dipakai untuk menentukan titik kebocoran.",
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
        description: "Alat pemantau kualitas udara untuk wilayah industri di Karawang, lengkap dengan dashboard web dan analisis data polutan.",
        technologies: ["IoT", "PM2.5 Sensor", "MQTT", "Machine Learning", "Dashboard"],
        details: [
            "Memantau PM1.0, PM2.5, PM10, suhu, kelembapan, dan tekanan udara.",
            "Website terintegrasi IoT untuk log dan visualisasi kualitas udara.",
            "Machine Learning untuk mengkorelasikan data sensor dengan tren polutan.",
            "Terdaftar sebagai Hak Cipta DJKI (2026) dan dipublikasikan di Jurnal Sosial Teknologi."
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
        description: "Dashboard analitik kafe untuk melihat pelanggan yang mulai berhenti datang, performa menu, dan rekomendasi promo.",
        technologies: ["Data Analytics", "Dashboard", "Web"],
        details: [
            "Ringkasan pelanggan berisiko churn beserta potensi pendapatan yang hilang.",
            "Analisis penjualan per menu.",
            "Rekomendasi program promo untuk menarik pelanggan kembali."
        ]
    },
    {
        title: "Dashboard Sales & Pipeline",
        kategori: "Kuliah",
        label: "Kuliah · Web · Data",
        year: "2026",
        type: ["web", "ai"],
        images: gallery("sales", 3, 2),
        description: "Sistem pemantauan tim sales: pipeline proyek, target penjualan, serta grafik dan analisis performa.",
        technologies: ["Web", "Dashboard", "Data Visualization"],
        details: [
            "Tabel pipeline proyek dengan status tiap peluang.",
            "Dashboard ringkasan nilai penjualan dan target.",
            "Halaman grafik dan analisis performa sales."
        ]
    },
    {
        title: "Game Edukasi Bangun Ruang",
        kategori: "Kuliah",
        label: "Kuliah · Web · Edukasi",
        year: "2026",
        type: ["web", "game"],
        images: gallery("gamesd", 5),
        description: "Game web untuk anak SD belajar bangun ruang lewat peta petualangan per kelas, kuis pasangan bentuk, dan sistem bintang.",
        technologies: ["HTML", "CSS", "JavaScript", "Game Design"],
        details: [
            "Peta petualangan berisi level untuk Kelas 1 sampai Kelas 6.",
            "Kuis interaktif mencocokkan benda sehari-hari dengan bentuk bangun ruang.",
            "Skor bintang dan layar level selesai untuk memotivasi anak."
        ]
    },
    {
        title: "TelesandiKu — Sistem Akademik",
        kategori: "Kuliah",
        label: "Kuliah · Web",
        year: "2025",
        type: ["web"],
        images: gallery("universitas", 39, 1, [10]),
        description: "Sistem informasi akademik berbasis web dengan modul mahasiswa, dosen, KRS, tugas, nilai, dan PMB.",
        technologies: ["PHP", "MySQL", "Bootstrap", "JavaScript"],
        details: [
            "Dashboard admin dengan rekap data mahasiswa dan dosen.",
            "Manajemen mata kuliah, KRS, tugas, dan nilai.",
            "Modul Penerimaan Mahasiswa Baru (PMB)."
        ]
    },
    {
        title: "Smart Sitting Monitor",
        kategori: "Kuliah",
        label: "Kuliah · IoT",
        year: "2025",
        type: ["iot"],
        images: [],
        description: "Monitoring kebiasaan duduk berbasis ESP32 dengan sensor tekanan FSR 402 dan sensor PIR.",
        technologies: ["ESP32", "FSR 402", "PIR", "MQTT"],
        details: [
            "FSR 402 mendeteksi distribusi tekanan saat duduk.",
            "Sensor PIR memvalidasi keberadaan pengguna.",
            "Analisis durasi dan pola duduk harian di dashboard."
        ]
    },
    {
        title: "Photobooth Interaktif",
        kategori: "Kuliah",
        label: "Kuliah · Computer Vision",
        year: "2025",
        type: ["ai"],
        images: [],
        description: "Photobooth berbasis Python yang memotret otomatis saat mendeteksi gesture pinch tangan, terhubung ke Arduino.",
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
        description: "Dashboard sistem filtrasi udara untuk memantau PM, VOC, suhu, dan mengatur kecepatan kipas.",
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
        description: "Kontrol relay lewat browser memakai ESP32-CAM, dengan pemantauan arus sensor ACS712.",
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
        description: "Konsep canting batik elektrik dengan pengendalian temperatur presisi (gagasan PKM-KC).",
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
        description: "Pemantau gas dari sampah organik untuk bahan bakar kompor, dengan pengaman otomatis saat bocor.",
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
        description: "Konsep perangkat wearable neuro-interface yang dikembangkan bersama tim Cerebro.",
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
        description: "Aplikasi desktop manajemen transaksi dengan JavaFX dan Maven, terhubung ke MySQL.",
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
        description: "Sistem informasi vendor pernikahan multi-role: vendor, sales, pembeli, dan admin.",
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
        description: "Website pembelajaran dasar Pentaho (Business Intelligence & ETL) berisi materi, tutorial studi kasus, dan kuis.",
        technologies: ["PHP", "MySQL", "HTML", "CSS", "Pentaho"],
        details: [
            "Halaman materi pengenalan Pentaho dan konsep ETL.",
            "Tutorial studi kasus transformasi data langkah demi langkah.",
            "Fitur kuis dengan beberapa kategori dan halaman hasil."
        ]
    },
    {
        title: "Digital Health — Booking Dokter",
        kategori: "SMK",
        label: "SMK · Web",
        year: "2021–2024",
        type: ["web"],
        images: gallery("kesehatan", 20),
        description: "Website layanan kesehatan untuk mendaftar, memilih dokter, dan membuat janji temu, dengan dashboard admin.",
        technologies: ["PHP", "MySQL", "Bootstrap"],
        details: [
            "Login dan registrasi pasien.",
            "Daftar dokter dan formulir booking jadwal.",
            "Dashboard admin untuk mengelola dan menyetujui janji temu."
        ]
    },
    {
        title: "O Dry — Kasir Laundry",
        kategori: "SMK",
        label: "SMK · Web",
        year: "2021–2024",
        type: ["web"],
        images: gallery("laundry", 17),
        description: "Aplikasi kasir laundry untuk mencatat pelanggan, paket, transaksi, dan mencetak nota.",
        technologies: ["PHP", "MySQL", "Bootstrap"],
        details: [
            "Dashboard ringkasan data member, paket, dan outlet.",
            "Input transaksi dengan pilihan paket dan biaya tambahan.",
            "Cetak nota transaksi otomatis."
        ]
    },
    {
        title: "Website Buku Tamu",
        kategori: "SMK",
        label: "SMK · Web",
        year: "2021–2024",
        type: ["web"],
        images: gallery("bukutamu", 11, 5),
        description: "Pengelolaan data tamu perusahaan dengan check-in/check-out, foto webcam, dan laporan bulanan.",
        technologies: ["PHP", "MySQL", "JavaScript", "Webcam"],
        details: [
            "Login admin dan manajemen sesi.",
            "Data pengunjung lengkap dengan foto dari webcam.",
            "Check-in, check-out, dan cetak laporan kunjungan bulanan."
        ]
    },
    {
        title: "Booking Lab — Sistem Kelas",
        kategori: "SMK",
        label: "SMK · Web",
        year: "2021–2024",
        type: ["web"],
        images: gallery("sistemkelas", 4, 4),
        description: "Sistem peminjaman ruang lab dan kelas dengan jadwal per jam dan riwayat booking.",
        technologies: ["PHP", "MySQL", "JavaScript"],
        details: [
            "Tabel jadwal ketersediaan ruangan per jam.",
            "Form booking ruangan dan daftar riwayat.",
            "Informasi denah dan fasilitas ruangan."
        ]
    },
    {
        title: "SUJAR — Belajar Luar Angkasa",
        kategori: "SMK",
        label: "SMK · Web",
        year: "2021–2024",
        type: ["web"],
        images: gallery("sujar", 8, 3),
        description: "Website pembelajaran ilmu luar angkasa dengan login, pencarian materi, dan kuis.",
        technologies: ["HTML", "CSS", "JavaScript", "PHP"],
        details: [
            "Login dan registrasi pengguna.",
            "Pencarian materi luar angkasa.",
            "Kuis interaktif dengan aturan, timer, dan skor."
        ]
    },
    {
        title: "Game Pixel Petualangan",
        kategori: "SMK",
        label: "SMK · Game",
        year: "2021–2024",
        type: ["game"],
        images: gallery("gamepixel", 6, 2),
        description: "Game platformer 2D bergaya pixel art dengan menu utama, simpan/muat permainan, dan pengaturan suara.",
        technologies: ["Unity", "C#", "Pixel Art"],
        details: [
            "Menu New Game, Load Game, dan Settings.",
            "Level dengan karakter, health bar, dan rintangan.",
            "Pengaturan musik dan efek suara."
        ]
    },
    {
        title: "Website Absensi",
        kategori: "SMK",
        label: "SMK · Web",
        year: "2021–2024",
        type: ["web"],
        images: [],
        description: "Absensi multi-user dengan hak akses admin dan pengguna.",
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
        description: "Pengelolaan inventaris barang masuk dan keluar dengan CRUD dan laporan.",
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
        description: "Aplikasi mobile Ionic untuk mengelola data inventaris barang.",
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
        description: "Aplikasi buku tamu digital berbasis Ionic V6 saat magang di PT Pipe Industri.",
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
        desc: "Membawa SENTRA: sistem evakuasi gedung dengan fusi 5 sensor, Fuzzy Logic, dan algoritma A*.",
        photos: gallery("juara-sentra", 4, 3)
    },
    {
        rank: "Juara 3",
        year: "2025",
        title: "Desain Inovasi Produk IoT 2025",
        org: "Politeknik Negeri Semarang",
        desc: "Prototipe generasi kedua mitigasi bencana dengan jaringan hibrida LoRa + ESP-NOW dan energi surya.",
        photos: gallery("juara-desain", 3, 3)
    },
    {
        rank: "Semifinalis",
        year: "2025",
        title: "RIC ERIC 2025",
        org: "Universitas Negeri Jakarta",
        desc: "SafeHike: pemantau keselamatan pendaki di area blank spot dengan SOS 3 level.",
        photos: []
    },
    {
        rank: "Semifinalis",
        year: "2024",
        title: "Technocorner 2024",
        org: "Universitas Gadjah Mada",
        desc: "Sistem Biogas: pemantau gas dari sampah organik dengan pengaman kebocoran.",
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
    { key: "game", label: "Game" }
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
