
/* =========================================
   ICONS
========================================= */

lucide.createIcons();


/* =========================================
   NAVIGATION
========================================= */

const navbar = document.getElementById("navbar");
const mobileToggle = document.getElementById("mobileToggle");
const navMenu = document.getElementById("navMenu");

mobileToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");

    mobileToggle.innerHTML = navMenu.classList.contains("open")
        ? '<i data-lucide="x"></i>'
        : '<i data-lucide="menu"></i>';

    lucide.createIcons();
});

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        mobileToggle.innerHTML = '<i data-lucide="menu"></i>';
        lucide.createIcons();
    });
});

window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 30);
});


/* =========================================
   PROJECT DATABASE
========================================= */

const projects = [
    {
        id: 1,
        title: "SENTRA — Sistem Evakuasi Cerdas",
        category: "college",
        types: ["iot", "ai"],
        categoryLabel: "COLLEGE • IoT • AI",
        year: "2025",
        description: "Sistem evakuasi darurat gedung bertingkat berbasis IoT dengan sensor fusion, Fuzzy Logic, dan algoritma A*.",
        tags: ["ESP32", "MQTT", "Fuzzy Logic", "A*", "NE555", "CD4017BE"],
        details: [
            "Menggunakan sensor MQ2, MQ7, MQ135, AHT20, dan BMP280.",
            "Mengimplementasikan Fuzzy Logic untuk menghasilkan risk score.",
            "Menggunakan algoritma A* untuk menentukan rute evakuasi.",
            "Mengembangkan adaptive exit sign dan running light hardware.",
            "Memiliki fail-safe local decision ketika MQTT terputus.",
            "Mengembangkan web dashboard dengan heatmap risiko."
        ],
        icon: "shield-alert"
    },
    {
        id: 2,
        title: "SafeHike — Sistem Keselamatan Pendaki",
        category: "college",
        types: ["iot"],
        categoryLabel: "COLLEGE • IoT",
        year: "2025",
        description: "Ekosistem keselamatan pendakian untuk area blank spot dengan integrasi LoRa, ESP-NOW, GPS, GSM, dan dashboard.",
        tags: ["ESP32-C3", "LoRa", "ESP-NOW", "GPS", "GSM", "MQTT"],
        details: [
            "Mengembangkan Captain Unit, Member Unit, dan unit stasioner.",
            "Menggunakan RSSI ESP-NOW untuk deteksi jarak.",
            "Menggunakan LoRa untuk komunikasi area tanpa sinyal.",
            "Memiliki sistem SOS tiga level.",
            "Mengembangkan auto-checkpoint pada dashboard.",
            "Unit stasioner menggunakan energi surya."
        ],
        icon: "mountain"
    },
    {
        id: 3,
        title: "Air Quality Control",
        category: "college",
        types: ["iot", "ai"],
        categoryLabel: "COLLEGE • IoT • AI & DATA",
        year: "2025",
        description: "Sistem monitoring kualitas udara wilayah industri dengan integrasi sensor, dashboard, dan analisis data.",
        tags: ["IoT", "MQTT", "Machine Learning", "Dashboard", "Data Analytics"],
        details: [
            "Monitoring PM1.0, PM2.5, PM10, suhu, kelembapan, dan tekanan udara.",
            "Mengembangkan website terintegrasi IoT.",
            "Menggunakan Machine Learning untuk mengkorelasikan data sensor.",
            "Mengimplementasikan beberapa kondisi kualitas udara."
        ],
        icon: "wind"
    },
    {
        id: 4,
        title: "Sistem Deteksi Kebocoran Pipa",
        category: "college",
        types: ["iot", "ai"],
        categoryLabel: "COLLEGE • IoT • RESEARCH",
        year: "2025",
        description: "Sistem deteksi lokasi kebocoran pipa menggunakan analisis pola aliran multi-node berbasis MQTT.",
        tags: ["ESP32", "MQTT", "Multi-Node", "IoT", "Data Analysis"],
        details: [
            "Menggunakan arsitektur multi-node.",
            "Mengirim data melalui MQTT.",
            "Menganalisis pola aliran untuk menentukan indikasi kebocoran.",
            "Berkaitan dengan HKI dan publikasi ilmiah."
        ],
        icon: "droplets"
    },
    {
        id: 5,
        title: "Smart Sitting Monitor",
        category: "college",
        types: ["iot", "ai"],
        categoryLabel: "COLLEGE • IoT",
        year: "2025",
        description: "Sistem monitoring kebiasaan duduk berbasis ESP32 menggunakan FSR dan PIR.",
        tags: ["ESP32", "FSR 402", "PIR", "MQTT", "Dashboard"],
        details: [
            "Menggunakan FSR 402 untuk mendeteksi tekanan.",
            "Menggunakan PIR untuk validasi keberadaan manusia.",
            "Menggunakan ESP32 sebagai mikrokontroler.",
            "Data dikirim ke dashboard menggunakan MQTT.",
            "Data sensor digunakan untuk analisis pola duduk."
        ],
        icon: "armchair"
    },
    {
        id: 6,
        title: "Canting Elektrik",
        category: "college",
        types: ["iot"],
        categoryLabel: "COLLEGE • EMBEDDED",
        year: "2025",
        description: "Konsep canting batik elektrik dengan sistem pengendalian temperatur.",
        tags: ["Arduino", "Temperature", "Embedded", "Control System"],
        details: [
            "Dikembangkan sebagai ide PKM-KC.",
            "Berfokus pada pengendalian temperatur canting.",
            "Menggabungkan embedded system dengan proses membatik."
        ],
        icon: "flame"
    },
    {
        id: 7,
        title: "Biogas Monitoring",
        category: "college",
        types: ["iot"],
        categoryLabel: "COMPETITION • IoT",
        year: "2024",
        description: "Sistem monitoring gas berbasis IoT dengan mekanisme keselamatan kebocoran gas.",
        tags: ["IoT", "Gas Sensor", "ESP32", "Safety System"],
        details: [
            "Memantau kadar gas.",
            "Memiliki sistem keselamatan ketika terdeteksi kebocoran.",
            "Dikembangkan untuk kompetisi IoT Technocorner 2024."
        ],
        icon: "flame"
    },
    {
        id: 8,
        title: "Waybro NeuroBand",
        category: "college",
        types: ["iot", "ai"],
        categoryLabel: "COLLEGE • INNOVATION",
        year: "2025",
        description: "Konsep perangkat wearable berbasis teknologi neuro-interface bersama tim Cerebro.",
        tags: ["Wearable", "IoT", "Innovation", "Neurotechnology"],
        details: [
            "Dikembangkan bersama tim Cerebro.",
            "Menggabungkan wearable technology dengan sistem cerdas.",
            "Berfokus pada eksplorasi neuro-interface."
        ],
        icon: "brain"
    },
    {
        id: 9,
        title: "Website Pembelajaran",
        category: "smk",
        types: ["web"],
        categoryLabel: "SMK • WEB DEVELOPMENT",
        year: "2021–2024",
        description: "Website pembelajaran online mengenai ilmu luar angkasa dengan autentikasi dan fitur interaktif.",
        tags: ["HTML", "CSS", "JavaScript", "PHP", "Database"],
        details: ["Login.", "Register.", "Search materi.", "Quiz.", "Logout."],
        icon: "book-open"
    },
    {
        id: 10,
        title: "Website Absensi",
        category: "smk",
        types: ["web"],
        categoryLabel: "SMK • WEB DEVELOPMENT",
        year: "2021–2024",
        description: "Website absensi multi-user dengan pemisahan akses administrator dan user.",
        tags: ["HTML", "CSS", "JavaScript", "PHP", "Database"],
        details: [
            "User dapat login dan logout.",
            "User dapat mengisi absensi.",
            "Admin dapat mengecek data absensi.",
            "Admin dapat membuat akun user.",
            "Admin memiliki fitur report."
        ],
        icon: "calendar-check"
    },
    {
        id: 11,
        title: "Website Stok Barang",
        category: "smk",
        types: ["web"],
        categoryLabel: "SMK • WEB DEVELOPMENT",
        year: "2021–2024",
        description: "Website pengelolaan barang masuk dan keluar dengan CRUD dan report.",
        tags: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
        details: ["Login.", "CRUD barang.", "CRUD supplier.", "Barang masuk dan keluar.", "Report.", "Logout."],
        icon: "package"
    },
    {
        id: 12,
        title: "Website Buku Tamu",
        category: "smk",
        types: ["web"],
        categoryLabel: "SMK • WEB DEVELOPMENT",
        year: "2021–2024",
        description: "Website pengelolaan data tamu perusahaan dengan integrasi webcam.",
        tags: ["HTML", "CSS", "JavaScript", "PHP", "Webcam"],
        details: ["Login.", "Logout.", "CRUD pengunjung.", "Integrasi webcam.", "Search pengunjung."],
        icon: "users"
    },
    {
        id: 13,
        title: "Pengelolaan Barang — Ionic",
        category: "smk",
        types: ["mobile"],
        categoryLabel: "SMK • MOBILE",
        year: "2021–2024",
        description: "Aplikasi berbasis Ionic untuk pengelolaan data barang.",
        tags: ["Ionic", "Mobile", "CRUD"],
        details: ["Menampilkan barang.", "Menambahkan barang.", "Menghapus barang."],
        icon: "smartphone"
    },
    {
        id: 14,
        title: "Buku Tamu — Ionic",
        category: "smk",
        types: ["mobile"],
        categoryLabel: "SMK • MOBILE",
        year: "2021–2024",
        description: "Aplikasi berbasis Ionic untuk memasukkan data buku tamu.",
        tags: ["Ionic", "Mobile", "Guest Book"],
        details: ["Menambahkan data buku tamu.", "Project mobile development saat SMK."],
        icon: "smartphone"
    },
    {
        id: 15,
        title: "TelesandiKu",
        category: "college",
        types: ["web"],
        categoryLabel: "WEB • ACADEMIC SYSTEM",
        year: "2025",
        description: "Sistem informasi akademik berbasis web dengan modul mahasiswa, dosen, KRS, tugas, nilai, dan PMB.",
        tags: ["PHP", "MySQL", "Bootstrap", "JavaScript"],
        details: ["Dashboard mahasiswa.", "KRS.", "Nilai.", "Data dosen.", "Mata kuliah.", "Pengumpulan tugas.", "PMB."],
        icon: "graduation-cap"
    },
    {
        id: 16,
        title: "Photobooth Interactive",
        category: "college",
        types: ["ai"],
        categoryLabel: "PYTHON • COMPUTER VISION",
        year: "2025",
        description: "Aplikasi photobooth interaktif berbasis Python dengan computer vision dan gesture hand pinch.",
        tags: ["Python", "OpenCV", "MediaPipe", "Arduino"],
        details: ["Menggunakan OpenCV.", "MediaPipe hand tracking.", "Gesture pinch.", "Terintegrasi Arduino.", "Memiliki tema visual."],
        icon: "camera"
    },
    {
        id: 17,
        title: "JavaFX AppTransaksi",
        category: "college",
        types: ["web"],
        categoryLabel: "JAVA • SOFTWARE",
        year: "2025",
        description: "Aplikasi transaksi berbasis JavaFX dengan database MySQL.",
        tags: ["Java", "JavaFX", "MySQL", "Maven"],
        details: ["Menggunakan JavaFX.", "Menggunakan Maven.", "Terhubung MySQL.", "Dikembangkan dengan JDK 21."],
        icon: "receipt"
    },
    {
        id: 18,
        title: "Wedding Vendor System",
        category: "college",
        types: ["web"],
        categoryLabel: "SOFTWARE • SYSTEM DESIGN",
        year: "2025",
        description: "Sistem informasi vendor pernikahan dengan beberapa role dan alur komunikasi pembeli-sales.",
        tags: ["Java", "Database", "UI/UX", "System Design"],
        details: ["Vendor.", "Sales.", "Pembeli.", "Admin.", "Komunikasi pembeli dan sales.", "Kategori venue, makeup, dan catering."],
        icon: "heart"
    },
    {
        id: 19,
        title: "Air Filtration Dashboard",
        category: "college",
        types: ["iot", "web"],
        categoryLabel: "IoT • DASHBOARD",
        year: "2025",
        description: "Dashboard monitoring sistem filtrasi udara yang menampilkan data kualitas udara dan kontrol kipas.",
        tags: ["ESP32", "MQTT", "Dashboard", "Sensors"],
        details: ["Monitoring PM dan VOC.", "Monitoring suhu dan kelembapan.", "Status sistem.", "Kontrol kecepatan fan.", "Aromatherapy."],
        icon: "air-vent"
    },
    {
        id: 20,
        title: "ESP32-CAM Relay System",
        category: "college",
        types: ["iot", "web"],
        categoryLabel: "IoT • EMBEDDED",
        year: "2025",
        description: "Sistem kontrol relay menggunakan ESP32-CAM yang dapat diakses melalui browser.",
        tags: ["ESP32-CAM", "Relay", "ACS712", "Web Control"],
        details: ["Kontrol relay melalui browser.", "Monitoring status relay.", "Monitoring arus ACS712.", "Buzzer sebagai feedback."],
        icon: "camera"
    }
];


/* =========================================
   RENDER PROJECTS
========================================= */

const projectsGrid = document.getElementById("projectsGrid");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("projectSearch");
const projectCount = document.getElementById("projectCount");

let currentFilter = "all";

function renderProjects() {
    const keyword = searchInput.value.toLowerCase().trim();

    const filtered = projects.filter(project => {
        const matchesFilter =
            currentFilter === "all" ||
            project.category === currentFilter ||
            project.types.includes(currentFilter);

        const text = [
            project.title,
            project.description,
            project.categoryLabel,
            project.tags.join(" ")
        ].join(" ").toLowerCase();

        return matchesFilter && text.includes(keyword);
    });

    projectsGrid.innerHTML = "";

    emptyState.style.display = filtered.length ? "none" : "block";

    projectCount.textContent =
        `${String(filtered.length).padStart(2, "0")} PROJECTS`;

    filtered.forEach(project => {
        const card = document.createElement("article");
        card.className = "project-card";

        card.innerHTML = `
            <div class="project-top">
                <span class="project-category">${project.categoryLabel}</span>
                <span class="project-year">${project.year}</span>
            </div>

            <div class="project-icon">
                <i data-lucide="${project.icon}"></i>
            </div>

            <h3>${project.title}</h3>
            <p>${project.description}</p>

            <div class="project-tags">
                ${project.tags.slice(0, 4).map(tag => `<span>${tag}</span>`).join("")}
            </div>

            <button class="project-open" aria-label="View project">
                <i data-lucide="arrow-up-right"></i>
            </button>
        `;

        card.addEventListener("click", () => openProjectModal(project));
        projectsGrid.appendChild(card);
    });

    lucide.createIcons();
}


/* =========================================
   FILTER & SEARCH
========================================= */

document.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");
        currentFilter = button.dataset.filter;
        renderProjects();
    });
});

searchInput.addEventListener("input", renderProjects);


/* =========================================
   MODAL
========================================= */

const modal = document.getElementById("projectModal");

function openProjectModal(project) {
    document.getElementById("modalCategory").textContent = project.categoryLabel;
    document.getElementById("modalYear").textContent = project.year;
    document.getElementById("modalTitle").textContent = project.title;
    document.getElementById("modalDescription").textContent = project.description;

    document.getElementById("modalTags").innerHTML =
        project.tags.map(tag => `<span>${tag}</span>`).join("");

    document.getElementById("modalDetails").innerHTML =
        project.details.map(detail =>
            `<div class="modal-detail-item">${detail}</div>`
        ).join("");

    modal.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeModal() {
    modal.classList.remove("active");
    document.body.style.overflow = "";
}

document.getElementById("modalClose").addEventListener("click", closeModal);

modal.addEventListener("click", event => {
    if (event.target === modal) closeModal();
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeModal();
});


/* =========================================
   ACHIEVEMENTS
========================================= */

const achievements = [
    {
        rank: "SEMIFINALIST",
        event: "IoT Technocorner 2024 — UGM",
        year: "2024",
        description: "Mengembangkan Biogas, sistem pemantauan gas berbasis IoT dengan sistem keselamatan kebocoran gas."
    },
    {
        rank: "SEMIFINALIST",
        event: "RIC ERIC — UNJ",
        year: "2025",
        description: "Mengembangkan SafeHike, sistem keselamatan pendaki untuk area blank spot dengan LoRa dan ESP-NOW."
    },
    {
        rank: "JUARA 3",
        event: "Desain Elektro Expo — POLINES",
        year: "2025",
        description: "Mengembangkan generasi kedua sistem IoT mitigasi bencana dengan hybrid LoRa dan ESP-NOW."
    },
    {
        rank: "JUARA 3",
        event: "IoT Elektro Expo — POLINES",
        year: "2025",
        description: "Mengembangkan SENTRA, sistem evakuasi cerdas gedung bertingkat berbasis sensor fusion, Fuzzy Logic, dan A*."
    }
];

document.getElementById("achievementGrid").innerHTML =
    achievements.map(item => `
        <article class="achievement-card">
            <div class="achievement-top">
                <strong class="achievement-rank">${item.rank}</strong>
                <span class="achievement-year">${item.year}</span>
            </div>
            <span class="label">COMPETITION</span>
            <h3>${item.event}</h3>
            <p>${item.description}</p>
        </article>
    `).join("");


/* =========================================
   SCROLL REVEAL
========================================= */

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, { threshold: .12 });

function observeReveal() {
    document.querySelectorAll(
        ".section:not(.visible), .achievement-card:not(.visible), .skill-card:not(.visible)"
    ).forEach(element => observer.observe(element));
}


/* =========================================
   ACTIVE NAVIGATION
========================================= */

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");

const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => {
                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === `#${entry.target.id}`
                );
            });
        }
    });
}, { rootMargin: "-35% 0px -55% 0px" });

sections.forEach(section => sectionObserver.observe(section));


/* =========================================
   HERO PARALLAX
========================================= */

const heroVisual = document.querySelector(".hero-visual");

window.addEventListener("mousemove", event => {
    if (window.innerWidth < 900) return;

    const x = (event.clientX / window.innerWidth - .5) * 8;
    const y = (event.clientY / window.innerHeight - .5) * 8;

    heroVisual.style.transform = `translate(${x}px, ${y}px)`;
});


/* =========================================
   INITIALIZE
========================================= */

renderProjects();
lucide.createIcons();
observeReveal();
