/**
 * WebLibrary - Native JS LocalStorage Backend Engine (Customer & Admin)
 */

const DB_KEYS = {
  BOOKS: "weblib_books_v2",
  USERS: "weblib_users_v2",
  LOANS: "weblib_loans_v2",
  REVIEWS: "weblib_reviews_v2",
  SESSION: "weblib_current_user_v2",
};

const INITIAL_BOOKS = [
  {
    id: 1,
    isbn: "978-602-03-3295-6",
    title: "Filosofi Teras: Filsafat Yunani-Romawi Kuno untuk Mental Tangguh",
    author: "Henry Manampiring",
    category: "Filsafat & Pengembangan Diri",
    year: 2019,
    stock: 4,
    isRecommended: true,
    cover:
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80",
    synopsis:
      "Sebuah pengantar praktis mengenai Stoisisme yang relevan untuk menghadapi kecemasan dan tekanan hidup modern dengan pikiran yang jernih dan rasional.",
    chapters: [
      {
        title: "Bab 1: Dikotomi Kendali",
        content:
          "Inti utama dari filsafat Stoa adalah memahami perbedaan mendasar antara hal-hal yang berada di bawah kendali kita dan hal-hal yang berada di luar kendali kita.\n\nOpini orang lain, cuaca, kemacetan lalu lintas, maupun keputusan orang lain adalah hal yang tidak bisa kita kendalikan sepenuhnya. Sebaliknya, pikiran kita, respons emosional kita, dan usaha yang kita lakukan sepenuhnya berada di dalam kendali kita.\n\nKebahagiaan dan ketenangan batin lahir ketika kita berhenti membuang energi untuk mengkhawatirkan hal-hal di luar kendali, dan memfokuskan seluruh perhatian pada tindakan terbaik kita hari ini.",
      },
      {
        title: "Bab 2: Mengendalikan Emosi Negatif",
        content:
          "Dalam pandangan Stoisisme, emosi negatif seperti amarah yang meledak-ledak atau kecemasan berlebih bukan muncul langsung dari peristiwa eksternal, melainkan dari interpretasi atau penilaian kita terhadap peristiwa tersebut.\n\nKetika kita melatih jeda sejenak sebelum bereaksi, akal sehat mengambil alih kendali sehingga kita mampu melihat persoalan secara objektif dan proporsional.",
      },
    ],
  },
  {
    id: 2,
    isbn: "978-979-3062-79-2",
    title: "Laskar Pelangi",
    author: "Andrea Hirata",
    category: "Sastra & Novel",
    year: 2005,
    stock: 3,
    isRecommended: true,
    cover:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80",
    synopsis:
      "Kisah perjuangan sepuluh anak dari keluarga miskin di Pulau Belitung yang bersekolah di sebuah sekolah Muhammadiyah yang penuh keterbatasan namun kaya akan mimpi.",
    chapters: [
      {
        title: "Bab 1: Sepuluh Murid Baru",
        content:
          "Pagi itu, di depan gedung SD Muhammadiyah yang hampir roboh, sembilan anak berdiri dengan jantung berdebar menunggu kedatangan murid kesepuluh agar sekolah mereka tidak ditutup oleh pengawas pendidikan.\n\nIbu Muslimah dan Pak Harfan memandang penuh harap ke arah jalan tanah merah, hingga akhirnya Harun datang menyelamatkan harapan seluruh kelas.",
      },
      {
        title: "Bab 2: Lintang dan Sepeda Tuanya",
        content:
          "Setiap hari Lintang mengayuh sepeda tuanya sejauh puluhan kilometer melewati rawa dan jalan berbatu demi menuntut ilmu. Keterbatasan fasilitas tak pernah memadamkan rasa ingin tahunya yang luar biasa terhadap matematika dan ilmu pengetahuan.",
      },
    ],
  },
  {
    id: 3,
    isbn: "978-013-2350-88-4",
    title: "Clean Code: A Handbook of Agile Software Craftsmanship",
    author: "Robert C. Martin",
    category: "Teknologi & Pemrograman",
    year: 2008,
    stock: 5,
    isRecommended: true,
    cover:
      "https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&w=600&q=80",
    synopsis:
      "Panduan fundamental bagi pengembang perangkat lunak untuk menulis kode yang bersih, mudah dibaca, terstruktur, dan mudah dipelihara dalam jangka panjang.",
    chapters: [
      {
        title: "Bab 1: Penamaan yang Bermakna",
        content:
          "Nama variabel, fungsi, dan kelas harus mengungkapkan maksud pembuatannya secara eksplisit. Jika sebuah nama membutuhkan komentar panjang untuk menjelaskan fungsinya, maka nama tersebut belum cukup jelas.\n\nGunakan nama yang dapat diucapkan dan mudah dicari di dalam basis kode yang besar.",
      },
      {
        title: "Bab 2: Fungsi yang Ringkas dan Fokus",
        content:
          "Aturan pertama dalam menulis fungsi adalah membuatnya tetap ringkas. Aturan kedua adalah membuatnya lebih ringkas lagi. Setiap fungsi sebaiknya hanya melakukan satu tugas spesifik dan melakukannya dengan sangat baik.",
      },
    ],
  },
  {
    id: 4,
    isbn: "978-602-424-694-5",
    title: "Laut Bercerita",
    author: "Leila S. Chudori",
    category: "Fiksi Sejarah",
    year: 2017,
    stock: 2,
    isRecommended: false,
    cover:
      "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=600&q=80",
    synopsis:
      "Novel fiksi sejarah yang bertutur tentang persahabatan, cinta, keluarga, dan rasa kehilangan para aktivis mahasiswa di era akhir 1990-an.",
    chapters: [
      {
        title: "Bab 1: Mati atau Hidup",
        content:
          "Di dasar laut yang sunyi, Biru Laut mengenang kembali diskusi-diskusi sastra di rumah tua Seyegan bersama sahabat-sahabatnya yang penuh idealisme dan keberanian menyuarakan keadilan.",
      },
    ],
  },
  {
    id: 5,
    isbn: "978-073-5211-29-2",
    title: "Atomic Habits: Perubahan Kecil yang Memberikan Hasil Luar Biasa",
    author: "James Clear",
    category: "Psikologi & Produktivitas",
    year: 2018,
    stock: 6,
    isRecommended: true,
    cover:
      "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=600&q=80",
    synopsis:
      "Kerangka kerja sistematis untuk membangun kebiasaan baik dan menghilangkan kebiasaan buruk melalui perbaikan kecil sebesar 1 persen setiap hari.",
    chapters: [
      {
        title: "Bab 1: Kekuatan Kebiasaan Atomik",
        content:
          "Jika Anda bisa menjadi 1 persen lebih baik setiap hari selama satu tahun, Anda akan berakhir 37 kali lebih baik pada akhir tahun. Kebiasaan adalah bunga majemuk dari pengembangan diri.",
      },
    ],
  },
  {
    id: 6,
    isbn: "978-602-06-3317-6",
    title: "Bumi Manusia",
    author: "Pramoedya Ananta Toer",
    category: "Sastra Klasik",
    year: 1980,
    stock: 3,
    isRecommended: true,
    cover:
      "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=600&q=80",
    synopsis:
      "Roman pertama dari Tetralogi Buru yang mengisahkan Minke, seorang pribumi terpelajar di masa kolonial Hindia Belanda yang memperjuangkan martabat kemanusiaan.",
    chapters: [
      {
        title: "Bab 1: Catatan Minke",
        content:
          "Orang boleh pandai setinggi langit, tapi selama ia tidak menulis, ia akan hilang di dalam masyarakat dan dari sejarah. Menulis adalah bekerja untuk keabadian.",
      },
    ],
  },
];

const INITIAL_USERS = [
  {
    id: 1,
    name: "Marcellino Putra",
    email: "user@library.id",
    password: "user123",
    role: "customer",
    memberCode: "LIB-2026-001",
    status: "Aktif",
  },
  {
    id: 2,
    name: "Administrator Perpus",
    email: "admin@library.id",
    password: "admin123",
    role: "admin",
    memberCode: "ADM-001",
    status: "Aktif",
  },
  {
    id: 3,
    name: "Nadia Kusuma",
    email: "nadia@library.id",
    password: "user123",
    role: "customer",
    memberCode: "LIB-2026-002",
    status: "Aktif",
  },
];

// Contoh transaksi awal agar Dashboard & Laporan Admin langsung terlihat hidup
const INITIAL_LOANS = [
  {
    id: "TRX-849201",
    userId: 3,
    userName: "Nadia Kusuma",
    bookId: 1,
    bookTitle:
      "Filosofi Teras: Filsafat Yunani-Romawi Kuno untuk Mental Tangguh",
    bookAuthor: "Henry Manampiring",
    bookCover:
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80",
    borrowDate: "2026-11-28",
    returnDate: "2026-12-05",
    actualReturnDate: null,
    status: "Menunggu Persetujuan",
  },
  {
    id: "TRX-731045",
    userId: 3,
    userName: "Nadia Kusuma",
    bookId: 2,
    bookTitle: "Laskar Pelangi",
    bookAuthor: "Andrea Hirata",
    bookCover:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80",
    borrowDate: "2026-11-10",
    returnDate: "2026-11-17",
    actualReturnDate: "2026-11-16",
    status: "Dikembalikan",
  },
];

const INITIAL_REVIEWS = [
  {
    id: 101,
    bookId: 1,
    userId: 3,
    userName: "Nadia Kusuma",
    rating: 5,
    comment:
      "Sangat membuka wawasan, bahasanya ringan dan mudah diterapkan sehari-hari.",
    date: "2026-11-12",
  },
  {
    id: 102,
    bookId: 2,
    userId: 3,
    userName: "Nadia Kusuma",
    rating: 5,
    comment: "Karya sastra Indonesia yang selalu menginspirasi.",
    date: "2026-11-17",
  },
  {
    id: 103,
    bookId: 3,
    userId: 98,
    userName: "Raka Pratama",
    rating: 5,
    comment: "Wajib dibaca sebelum mengerjakan proyek software besar.",
    date: "2026-11-01",
  },
];

function initDatabase() {
  if (!localStorage.getItem(DB_KEYS.BOOKS)) {
    localStorage.setItem(DB_KEYS.BOOKS, JSON.stringify(INITIAL_BOOKS));
  }
  if (!localStorage.getItem(DB_KEYS.USERS)) {
    localStorage.setItem(DB_KEYS.USERS, JSON.stringify(INITIAL_USERS));
  }
  if (!localStorage.getItem(DB_KEYS.LOANS)) {
    localStorage.setItem(DB_KEYS.LOANS, JSON.stringify(INITIAL_LOANS));
  }
  if (!localStorage.getItem(DB_KEYS.REVIEWS)) {
    localStorage.setItem(DB_KEYS.REVIEWS, JSON.stringify(INITIAL_REVIEWS));
  }
  checkOverdueLoans();
}

const DB = {
  getBooks: () => JSON.parse(localStorage.getItem(DB_KEYS.BOOKS) || "[]"),
  saveBooks: (books) =>
    localStorage.setItem(DB_KEYS.BOOKS, JSON.stringify(books)),
  getBookById: (id) => DB.getBooks().find((b) => b.id === Number(id)),

  getUsers: () => JSON.parse(localStorage.getItem(DB_KEYS.USERS) || "[]"),
  saveUsers: (users) =>
    localStorage.setItem(DB_KEYS.USERS, JSON.stringify(users)),

  getLoans: () => JSON.parse(localStorage.getItem(DB_KEYS.LOANS) || "[]"),
  saveLoans: (loans) =>
    localStorage.setItem(DB_KEYS.LOANS, JSON.stringify(loans)),

  getReviews: () => JSON.parse(localStorage.getItem(DB_KEYS.REVIEWS) || "[]"),
  saveReviews: (reviews) =>
    localStorage.setItem(DB_KEYS.REVIEWS, JSON.stringify(reviews)),

  getCurrentUser: () =>
    JSON.parse(localStorage.getItem(DB_KEYS.SESSION) || "null"),
  setCurrentUser: (user) =>
    localStorage.setItem(DB_KEYS.SESSION, JSON.stringify(user)),
  logout: () => {
    localStorage.removeItem(DB_KEYS.SESSION);
    window.location.href = "index.html";
  },
};

// Otomatis cek keterlambatan (Poin 3b: Lewat batas kembali -> status Terlambat & bacaan terkunci)
function checkOverdueLoans() {
  const todayStr = new Date().toISOString().split("T")[0];
  const loans = DB.getLoans();
  let updated = false;

  loans.forEach((loan) => {
    if (loan.status === "Disetujui" && loan.returnDate < todayStr) {
      loan.status = "Terlambat";
      updated = true;
    }
  });

  if (updated) {
    DB.saveLoans(loans);
  }
}

function getBookRating(bookId) {
  const reviews = DB.getReviews().filter((r) => r.bookId === Number(bookId));
  if (reviews.length === 0) return { avg: "4.5", count: 0 };
  const sum = reviews.reduce((acc, r) => acc + Number(r.rating), 0);
  return {
    avg: (sum / reviews.length).toFixed(1),
    count: reviews.length,
  };
}

// Status Akses Baca Buku (Unlock hanya jika Disetujui & belum lewat tanggal kembali)
function getUserBookAccess(userId, bookId) {
  if (!userId) return { canRead: false, state: "guest" };
  const todayStr = new Date().toISOString().split("T")[0];
  const userLoans = DB.getLoans().filter(
    (l) => l.userId === Number(userId) && l.bookId === Number(bookId),
  );

  const activeApproved = userLoans.find(
    (l) => l.status === "Disetujui" && l.returnDate >= todayStr,
  );
  if (activeApproved) {
    return { canRead: true, state: "unlocked", loan: activeApproved };
  }

  const pendingLoan = userLoans.find(
    (l) => l.status === "Menunggu Persetujuan",
  );
  if (pendingLoan) {
    return { canRead: false, state: "pending", loan: pendingLoan };
  }

  const overdueLoan = userLoans.find((l) => l.status === "Terlambat");
  if (overdueLoan) {
    return { canRead: false, state: "overdue", loan: overdueLoan };
  }

  return { canRead: false, state: "locked" };
}

// Syarat Ulasan: Pernah disetujui/dipinjam/dikembalikan DAN belum pernah mengulas buku ini
function getReviewEligibility(userId, bookId) {
  if (!userId) return { allowed: false, reason: "not_logged_in" };

  const alreadyReviewed = DB.getReviews().some(
    (r) => r.userId === Number(userId) && r.bookId === Number(bookId),
  );
  if (alreadyReviewed) {
    return { allowed: false, reason: "already_reviewed" };
  }

  const validStatuses = ["Disetujui", "Dikembalikan", "Terlambat"];
  const hasBorrowed = DB.getLoans().some(
    (l) =>
      l.userId === Number(userId) &&
      l.bookId === Number(bookId) &&
      validStatuses.includes(l.status),
  );
  if (!hasBorrowed) {
    return { allowed: false, reason: "never_borrowed" };
  }

  return { allowed: true, reason: "ok" };
}

function getStatusBadgeHTML(status) {
  switch (status) {
    case "Menunggu Persetujuan":
      return `<span class="badge rounded-pill bg-warning-subtle text-warning-emphasis border border-warning-subtle">Menunggu Persetujuan</span>`;
    case "Disetujui":
      return `<span class="badge rounded-pill bg-primary-subtle text-primary-emphasis border border-primary-subtle">Dipinjam (Aktif)</span>`;
    case "Dikembalikan":
      return `<span class="badge rounded-pill bg-success-subtle text-success-emphasis border border-success-subtle">Dikembalikan</span>`;
    case "Terlambat":
      return `<span class="badge rounded-pill bg-danger-subtle text-danger-emphasis border border-danger-subtle">Terlambat (Terkunci)</span>`;
    case "Ditolak":
      return `<span class="badge rounded-pill bg-secondary-subtle text-secondary-emphasis border border-secondary-subtle">Ditolak</span>`;
    default:
      return `<span class="badge rounded-pill bg-light text-dark">${status}</span>`;
  }
}

/* ================= CUSTOMER NAVBAR & CARDS ================= */
function renderNavbar(activePage = "beranda") {
  const user = DB.getCurrentUser();
  const navContainer = document.getElementById("global-navbar");
  if (!navContainer) return;

  const adminShortcut =
    user && user.role === "admin"
      ? `<li><a class="dropdown-item py-2 small fw-semibold text-success" href="admin-dashboard.html"><i class="bi bi-speedometer2 me-2"></i>Panel Admin</a></li>`
      : "";

  const authSectionHTML = user
    ? `
      <div class="dropdown">
        <button class="btn border-0 d-flex align-items-center gap-2 p-1 rounded-pill" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          <span class="user-avatar-circle">${user.name.charAt(0).toUpperCase()}</span>
          <span class="fw-semibold text-dark small">Hi, ${user.name.split(" ")[0]} !</span>
          <i class="bi bi-chevron-down small text-muted"></i>
        </button>
        <ul class="dropdown-menu dropdown-menu-end shadow-sm border-0 mt-2" style="border-radius: 12px;">
          <li class="px-3 py-2 border-bottom">
            <div class="fw-bold small">${user.name}</div>
            <div class="text-muted" style="font-size: 0.75rem;">ID: ${user.memberCode}</div>
          </li>
          ${adminShortcut}
          <li><a class="dropdown-item py-2 small" href="riwayat-buku.html"><i class="bi bi-journal-bookmark me-2"></i>Riwayat Pinjam Saya</a></li>
          <li><hr class="dropdown-divider"></li>
          <li><button class="dropdown-item py-2 small text-danger" onclick="DB.logout()"><i class="bi bi-box-arrow-right me-2"></i>Keluar (Logout)</button></li>
        </ul>
      </div>
    `
    : `
      <div class="d-flex align-items-center gap-2">
        <button class="btn btn-outline-classic btn-sm px-3" onclick="openAuthModal('login')">Masuk</button>
        <button class="btn btn-forest btn-sm px-3" onclick="openAuthModal('register')">Daftar Anggota</button>
      </div>
    `;

  navContainer.innerHTML = `
    <nav class="navbar navbar-expand-lg navbar-library sticky-top">
      <div class="container">
        <a class="navbar-brand brand-logo" href="index.html">
          <span class="brand-mark"><i class="bi bi-book-half"></i></span>
          <span>WebLibrary</span>
        </a>
        <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarContent">
          <ul class="navbar-nav mx-auto mb-2 mb-lg-0 gap-1">
            <li class="nav-item">
              <a class="nav-link ${activePage === "beranda" ? "active" : ""}" href="index.html">Beranda</a>
            </li>
            <li class="nav-item">
              <a class="nav-link ${activePage === "pencarian" ? "active" : ""}" href="index.html#katalog-section" onclick="focusSearchBox(event)">Pencarian Buku</a>
            </li>
            <li class="nav-item">
              <a class="nav-link ${activePage === "riwayat" ? "active" : ""}" href="riwayat-buku.html">Riwayat Pinjam</a>
            </li>
          </ul>
          <div class="d-flex align-items-center">
            ${authSectionHTML}
          </div>
        </div>
      </div>
    </nav>
  `;
}

function createBookCardHTML(book) {
  const rating = getBookRating(book.id);
  const outOfStock = book.stock <= 0;
  const user = DB.getCurrentUser();
  const access = user
    ? getUserBookAccess(user.id, book.id)
    : { canRead: false, state: "guest" };

  let actionBtnHTML = `
    <button class="btn btn-forest btn-sm px-3" onclick="openBorrowModal(${book.id})" ${outOfStock ? "disabled" : ""}>
      ${outOfStock ? "Habis" : "Pinjam"}
    </button>
  `;

  if (access.canRead) {
    actionBtnHTML = `
      <button class="btn btn-success btn-sm px-3 fw-semibold" onclick="openEReader(${book.id})">
        <i class="bi bi-book-fill me-1"></i>Baca
      </button>
    `;
  } else if (access.state === "pending") {
    actionBtnHTML = `<span class="badge bg-warning-subtle text-warning-emphasis py-2 px-2">Menunggu ACC</span>`;
  }

  return `
    <div class="col-12 col-sm-6 col-lg-3">
      <div class="book-card">
        <a href="detail-buku.html?id=${book.id}" class="book-cover-box d-block">
          <img src="${book.cover}" alt="${book.title}" loading="lazy">
          <span class="book-stock-pill ${outOfStock ? "text-danger" : ""}">
            ${outOfStock ? "Stok Habis" : `Tersedia: ${book.stock}`}
          </span>
        </a>
        <div class="book-card-body">
          <span class="category-badge">${book.category}</span>
          <a href="detail-buku.html?id=${book.id}" class="book-title-link" title="${book.title}">
            ${book.title}
          </a>
          <div class="book-author">Dibuat oleh : <strong class="text-dark fw-medium">${book.author}</strong></div>
          
          <div class="book-card-footer">
            <div class="rating-display" title="${rating.count} ulasan">
              <i class="bi bi-star-fill"></i>
              <span>${rating.avg}</span>
            </div>
            <div class="d-flex gap-2 align-items-center">
              <a href="detail-buku.html?id=${book.id}" class="btn btn-outline-classic btn-sm px-2" title="Detail & Ulasan">
                <i class="bi bi-eye"></i>
              </a>
              ${actionBtnHTML}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

/* ================= ADMIN SHELL (SIDEBAR & TOPBAR) ================= */
function guardAdminPage() {
  const user = DB.getCurrentUser();
  if (!user || user.role !== "admin") {
    alert("Akses ditolak. Halaman ini khusus Administrator.");
    window.location.href = "index.html";
    return null;
  }
  return user;
}

function renderAdminLayout(activeMenu, pageTitle) {
  const admin = guardAdminPage();
  if (!admin) return;

  const sidebarEl = document.getElementById("admin-sidebar-container");
  const topbarEl = document.getElementById("admin-topbar-container");

  const menuItems = [
    {
      key: "dashboard",
      label: "Dashboard",
      icon: "bi-grid-1x2",
      href: "admin-dashboard.html",
    },
    {
      key: "buku",
      label: "Manajemen Buku",
      icon: "bi-book",
      href: "admin-buku.html",
    },
    {
      key: "peminjaman",
      label: "Data Peminjaman",
      icon: "bi-journal-check",
      href: "admin-peminjaman.html",
    },
    {
      key: "laporan",
      label: "Laporan Aktivitas",
      icon: "bi-file-earmark-bar-graph",
      href: "admin-laporan.html",
    },
    {
      key: "anggota",
      label: "Manajemen Pengguna",
      icon: "bi-people",
      href: "admin-anggota.html",
    },
  ];

  if (sidebarEl) {
    sidebarEl.innerHTML = `
      <aside class="admin-sidebar" id="adminSidebar">
        <div class="admin-sidebar-header justify-content-between">
          <a href="admin-dashboard.html" class="brand-logo">
            <span class="brand-mark"><i class="bi bi-book-half"></i></span>
            <span>WebLibrary</span>
          </a>
          <button class="btn btn-sm d-lg-none" onclick="toggleAdminSidebar()"><i class="bi bi-x-lg"></i></button>
        </div>
        <nav class="admin-nav-list">
          ${menuItems
            .map(
              (item) => `
            <a href="${item.href}" class="admin-nav-link ${activeMenu === item.key ? "active" : ""}">
              <i class="bi ${item.icon}"></i>
              <span>${item.label}</span>
            </a>
          `,
            )
            .join("")}
        </nav>
        <div class="p-3 border-top" style="border-color: var(--border-hairline) !important;">
          <a href="index.html" class="btn btn-outline-classic btn-sm w-100 mb-2">
            <i class="bi bi-globe me-1"></i>Lihat Web Customer
          </a>
          <button onclick="DB.logout()" class="btn btn-outline-danger btn-sm w-100">
            <i class="bi bi-box-arrow-right me-1"></i>Keluar
          </button>
        </div>
      </aside>
    `;
  }

  if (topbarEl) {
    topbarEl.innerHTML = `
      <header class="admin-topbar">
        <div class="d-flex align-items-center gap-3">
          <button class="btn btn-outline-classic btn-sm d-lg-none" onclick="toggleAdminSidebar()">
            <i class="bi bi-list"></i>
          </button>
          <h1 class="h5 font-serif fw-bold mb-0">${pageTitle}</h1>
        </div>
        <div class="d-flex align-items-center gap-2">
          <span class="user-avatar-circle">${admin.name.charAt(0).toUpperCase()}</span>
          <div class="d-none sm-block text-start">
            <div class="fw-semibold small lh-1">${admin.name}</div>
            <span class="text-muted" style="font-size: 0.72rem;">Administrator</span>
          </div>
        </div>
      </header>
    `;
  }
}

function toggleAdminSidebar() {
  const sb = document.getElementById("adminSidebar");
  if (sb) sb.classList.toggle("show");
}

/* ================= GLOBAL MODALS (AUTH, BORROW, E-READER) ================= */
function injectGlobalModals() {
  if (document.getElementById("global-modals-wrapper")) return;

  const wrapper = document.createElement("div");
  wrapper.id = "global-modals-wrapper";
  wrapper.innerHTML = `
    <!-- Modal Login & Register -->
    <div class="modal fade" id="authModal" tabindex="-1" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content p-2">
          <div class="modal-header border-0 pb-0">
            <div>
              <h5 class="modal-title font-serif fw-bold" id="authModalTitle">Masuk ke Akun</h5>
              <p class="text-muted small mb-0" id="authModalSubtitle">Akses peminjaman digital dan E-Reader WebLibrary.</p>
            </div>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body pt-3">
            <div id="authAlert" class="alert alert-danger py-2 small d-none"></div>
            <form id="loginForm" onsubmit="handleLogin(event)">
              <div class="mb-3">
                <label class="form-label small fw-semibold">Email</label>
                <input type="email" id="loginEmail" class="form-control" placeholder="user@library.id" required>
              </div>
              <div class="mb-3">
                <label class="form-label small fw-semibold">Kata Sandi</label>
                <input type="password" id="loginPassword" class="form-control" placeholder="••••••••" required>
              </div>
              <div class="p-2 mb-3 rounded-3 small" style="background-color: var(--bg-paper); border: 1px dashed var(--border-hairline);">
                <div class="fw-semibold text-dark mb-1"><i class="bi bi-key me-1"></i>Akun Demo Pengujian:</div>
                <div class="text-muted">User: <code>user@library.id</code> / <code>user123</code></div>
                <div class="text-muted">Admin: <code>admin@library.id</code> / <code>admin123</code></div>
              </div>
              <button type="submit" class="btn btn-forest w-100 py-2">Masuk Sekarang</button>
              <div class="text-center mt-3 small text-muted">
                Belum punya akun anggota? <a href="#" class="text-decoration-none fw-semibold" style="color: var(--accent-forest);" onclick="switchAuthMode('register', event)">Daftar di sini</a>
              </div>
            </form>

            <form id="registerForm" class="d-none" onsubmit="handleRegister(event)">
              <div class="mb-3">
                <label class="form-label small fw-semibold">Nama Lengkap</label>
                <input type="text" id="regName" class="form-control" placeholder="Nama lengkap Anda" required>
              </div>
              <div class="mb-3">
                <label class="form-label small fw-semibold">Email</label>
                <input type="email" id="regEmail" class="form-control" placeholder="nama@email.com" required>
              </div>
              <div class="mb-3">
                <label class="form-label small fw-semibold">Kata Sandi</label>
                <input type="password" id="regPassword" class="form-control" minlength="6" required>
              </div>
              <button type="submit" class="btn btn-forest w-100 py-2">Daftar & Masuk</button>
              <div class="text-center mt-3 small text-muted">
                Sudah terdaftar? <a href="#" class="text-decoration-none fw-semibold" style="color: var(--accent-forest);" onclick="switchAuthMode('login', event)">Masuk di sini</a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Pengajuan Peminjaman Buku -->
    <div class="modal fade" id="borrowModal" tabindex="-1" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content p-2">
          <div class="modal-header border-0 pb-0">
            <div>
              <h5 class="modal-title font-serif fw-bold">Ajukan Peminjaman E-Book</h5>
              <p class="text-muted small mb-0">Akses baca buku akan terbuka setelah disetujui Admin.</p>
            </div>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body pt-3">
            <form id="borrowForm" onsubmit="confirmBorrowSubmit(event)">
              <input type="hidden" id="borrowBookId">
              <div class="d-flex gap-3 p-3 rounded-3 mb-3" style="background-color: var(--bg-paper); border: 1px solid var(--border-hairline);">
                <img id="borrowBookCover" src="" alt="Cover" class="rounded-2" style="width: 56px; height: 78px; object-fit: cover;">
                <div>
                  <span class="badge bg-success-subtle text-success-emphasis mb-1" id="borrowBookCategory">Kategori</span>
                  <h6 class="font-serif fw-bold mb-1" id="borrowBookTitle">Judul Buku</h6>
                  <div class="small text-muted">Lisensi tersedia: <strong id="borrowBookStock" class="text-dark">0</strong></div>
                </div>
              </div>

              <div class="row g-3 mb-3">
                <div class="col-6">
                  <label class="form-label small fw-semibold">Tanggal Mulai Pinjam</label>
                  <input type="date" id="borrowStartDate" class="form-control" required onchange="updateReturnMinDate()">
                </div>
                <div class="col-6">
                  <label class="form-label small fw-semibold">Batas Tanggal Kembali</label>
                  <input type="date" id="borrowEndDate" class="form-control" required>
                </div>
              </div>

              <div class="small text-muted mb-3">
                <i class="bi bi-info-circle me-1 text-success"></i>Setelah batas kembali lewat, buku akan otomatis terkunci kembali.
              </div>

              <div class="d-flex gap-2 justify-content-end">
                <button type="button" class="btn btn-outline-classic" data-bs-dismiss="modal">Batal</button>
                <button type="submit" class="btn btn-forest px-4">Kirim Pengajuan</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Built-in E-Reader (Baca Buku) -->
    <div class="modal fade" id="eReaderModal" tabindex="-1" aria-hidden="true">
      <div class="modal-dialog modal-fullscreen">
        <div class="modal-content rounded-0 border-0">
          <div class="modal-header border-bottom px-4 py-3" style="background-color: var(--bg-card);">
            <div>
              <span class="badge bg-success-subtle text-success mb-1">Mode Baca Digital (Unlocked)</span>
              <h5 class="modal-title font-serif fw-bold mb-0" id="readerBookTitle">Judul Buku</h5>
              <small class="text-muted" id="readerBookAuthor">Penulis</small>
            </div>
            <div class="d-flex align-items-center gap-2">
              <button class="btn btn-outline-classic btn-sm" onclick="changeReaderFontSize(-0.1)" title="Perkecil Huruf">A-</button>
              <button class="btn btn-outline-classic btn-sm" onclick="changeReaderFontSize(0.1)" title="Perbesar Huruf">A+</button>
              <button class="btn btn-outline-classic btn-sm" onclick="toggleReaderTheme()" title="Mode Gelap/Terang">
                <i class="bi bi-moon-stars"></i>
              </button>
              <button type="button" class="btn btn-forest btn-sm ms-2" data-bs-dismiss="modal">Tutup Buku</button>
            </div>
          </div>
          <div class="modal-body ereader-body p-4 p-md-5" id="eReaderBody">
            <div class="ereader-paper" id="eReaderPaper">
              <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 pb-3 mb-4 border-bottom">
                <select id="readerChapterSelect" class="form-select w-auto fw-semibold" onchange="renderSelectedChapter()"></select>
                <span class="small opacity-75" id="readerChapterIndicator">Bab 1 dari 1</span>
              </div>
              <h3 class="fw-bold mb-4" id="readerChapterHeading">Judul Bab</h3>
              <div id="readerChapterText" style="white-space: pre-line;"></div>
              <div class="d-flex justify-content-between mt-5 pt-4 border-top">
                <button class="btn btn-outline-classic btn-sm" id="btnPrevChapter" onclick="navigateChapter(-1)">
                  <i class="bi bi-arrow-left me-1"></i>Bab Sebelumnya
                </button>
                <button class="btn btn-forest btn-sm" id="btnNextChapter" onclick="navigateChapter(1)">
                  Bab Berikutnya<i class="bi bi-arrow-right ms-1"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(wrapper);
}

// Auth Handlers
function openAuthModal(mode = "login") {
  injectGlobalModals();
  switchAuthMode(mode);
  bootstrap.Modal.getOrCreateInstance(
    document.getElementById("authModal"),
  ).show();
}

function switchAuthMode(mode, e) {
  if (e) e.preventDefault();
  document.getElementById("authAlert").classList.add("d-none");
  if (mode === "login") {
    document.getElementById("authModalTitle").textContent = "Masuk ke Akun";
    document.getElementById("loginForm").classList.remove("d-none");
    document.getElementById("registerForm").classList.add("d-none");
  } else {
    document.getElementById("authModalTitle").textContent =
      "Pendaftaran Anggota Baru";
    document.getElementById("loginForm").classList.add("d-none");
    document.getElementById("registerForm").classList.remove("d-none");
  }
}

function handleLogin(e) {
  e.preventDefault();
  const email = document
    .getElementById("loginEmail")
    .value.trim()
    .toLowerCase();
  const pass = document.getElementById("loginPassword").value;
  const found = DB.getUsers().find(
    (u) => u.email.toLowerCase() === email && u.password === pass,
  );

  if (!found) {
    const alertBox = document.getElementById("authAlert");
    alertBox.textContent = "Email atau kata sandi salah.";
    alertBox.classList.remove("d-none");
    return;
  }

  if (found.status === "Nonaktif") {
    const alertBox = document.getElementById("authAlert");
    alertBox.textContent = "Akun Anda sedang dinonaktifkan oleh Admin.";
    alertBox.classList.remove("d-none");
    return;
  }

  DB.setCurrentUser(found);
  bootstrap.Modal.getInstance(document.getElementById("authModal")).hide();

  // Poin 3a: Admin otomatis diarahkan ke admin-dashboard.html
  if (found.role === "admin") {
    window.location.href = "admin-dashboard.html";
  } else {
    window.location.reload();
  }
}

function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim().toLowerCase();
  const password = document.getElementById("regPassword").value;
  const users = DB.getUsers();

  if (users.some((u) => u.email.toLowerCase() === email)) {
    const alertBox = document.getElementById("authAlert");
    alertBox.textContent = "Email sudah terdaftar.";
    alertBox.classList.remove("d-none");
    return;
  }

  const newUser = {
    id: Date.now(),
    name,
    email,
    password,
    role: "customer",
    memberCode: "LIB-2026-" + String(users.length + 1).padStart(3, "0"),
    status: "Aktif",
  };

  users.push(newUser);
  DB.saveUsers(users);
  DB.setCurrentUser(newUser);
  window.location.reload();
}

// Borrow Handlers
function openBorrowModal(bookId) {
  const user = DB.getCurrentUser();
  if (!user) {
    openAuthModal("login");
    return;
  }

  const access = getUserBookAccess(user.id, bookId);
  if (access.canRead) {
    openEReader(bookId);
    return;
  }
  if (access.state === "pending") {
    alert(
      "Anda sudah mengajukan peminjaman untuk buku ini. Menunggu persetujuan Admin.",
    );
    return;
  }

  const book = DB.getBookById(bookId);
  if (!book || book.stock <= 0) {
    alert("Maaf, stok lisensi buku ini sedang habis.");
    return;
  }

  injectGlobalModals();
  document.getElementById("borrowBookId").value = book.id;
  document.getElementById("borrowBookCover").src = book.cover;
  document.getElementById("borrowBookCategory").textContent = book.category;
  document.getElementById("borrowBookTitle").textContent = book.title;
  document.getElementById("borrowBookStock").textContent = book.stock;

  const today = new Date();
  const nextWeek = new Date();
  nextWeek.setDate(today.getDate() + 7);

  const startStr = today.toISOString().split("T")[0];
  const endStr = nextWeek.toISOString().split("T")[0];

  const startInput = document.getElementById("borrowStartDate");
  const endInput = document.getElementById("borrowEndDate");
  startInput.value = startStr;
  startInput.min = startStr;
  endInput.value = endStr;
  endInput.min = startStr;

  bootstrap.Modal.getOrCreateInstance(
    document.getElementById("borrowModal"),
  ).show();
}

function updateReturnMinDate() {
  const startVal = document.getElementById("borrowStartDate").value;
  const endInput = document.getElementById("borrowEndDate");
  endInput.min = startVal;
  if (endInput.value < startVal) endInput.value = startVal;
}

function confirmBorrowSubmit(e) {
  e.preventDefault();
  const user = DB.getCurrentUser();
  if (!user) return;

  const bookId = Number(document.getElementById("borrowBookId").value);
  const borrowDate = document.getElementById("borrowStartDate").value;
  const returnDate = document.getElementById("borrowEndDate").value;

  const books = DB.getBooks();
  const bookIndex = books.findIndex((b) => b.id === bookId);
  if (bookIndex === -1 || books[bookIndex].stock <= 0) {
    alert("Stok buku tidak mencukupi.");
    return;
  }

  // Kurangi stok sementara saat pengajuan dibuat (jika ditolak admin, stok otomatis dikembalikan)
  books[bookIndex].stock -= 1;
  DB.saveBooks(books);

  const loans = DB.getLoans();
  loans.unshift({
    id: "TRX-" + Date.now().toString().slice(-6),
    userId: user.id,
    userName: user.name,
    bookId: books[bookIndex].id,
    bookTitle: books[bookIndex].title,
    bookAuthor: books[bookIndex].author,
    bookCover: books[bookIndex].cover,
    borrowDate,
    returnDate,
    actualReturnDate: null,
    status: "Menunggu Persetujuan",
  });
  DB.saveLoans(loans);

  bootstrap.Modal.getInstance(document.getElementById("borrowModal")).hide();
  alert(
    "Pengajuan peminjaman berhasil dikirim! Buku dapat dibaca setelah disetujui oleh Admin.",
  );
  window.location.reload();
}

/* ================= E-READER ENGINE ================= */
let activeReaderBook = null;
let currentChapterIdx = 0;
let currentReaderFontRem = 1.1;

function openEReader(bookId) {
  const user = DB.getCurrentUser();
  if (!user) {
    openAuthModal("login");
    return;
  }

  // Validasi ulang kunci akses sebelum membuka bacaan
  const access = getUserBookAccess(user.id, bookId);
  if (!access.canRead && user.role !== "admin") {
    alert(
      "Akses terkunci. Anda harus meminjam buku ini dan mendapat persetujuan Admin untuk membacanya.",
    );
    return;
  }

  const book = DB.getBookById(bookId);
  if (!book) return;

  activeReaderBook = book;
  currentChapterIdx = 0;

  injectGlobalModals();
  document.getElementById("readerBookTitle").textContent = book.title;
  document.getElementById("readerBookAuthor").textContent =
    `Oleh ${book.author} • ISBN ${book.isbn}`;

  const chapters =
    book.chapters && book.chapters.length > 0
      ? book.chapters
      : [{ title: "Ringkasan Isi Buku", content: book.synopsis }];

  activeReaderBook._parsedChapters = chapters;

  const select = document.getElementById("readerChapterSelect");
  select.innerHTML = chapters
    .map((ch, idx) => `<option value="${idx}">${ch.title}</option>`)
    .join("");

  renderSelectedChapter();
  bootstrap.Modal.getOrCreateInstance(
    document.getElementById("eReaderModal"),
  ).show();
}

function renderSelectedChapter() {
  if (!activeReaderBook) return;
  const select = document.getElementById("readerChapterSelect");
  currentChapterIdx = Number(select.value);
  const chapters = activeReaderBook._parsedChapters;
  const ch = chapters[currentChapterIdx];

  document.getElementById("readerChapterHeading").textContent = ch.title;
  document.getElementById("readerChapterText").textContent = ch.content;
  document.getElementById("readerChapterIndicator").textContent =
    `Bagian ${currentChapterIdx + 1} dari ${chapters.length}`;

  document.getElementById("btnPrevChapter").disabled = currentChapterIdx === 0;
  document.getElementById("btnNextChapter").disabled =
    currentChapterIdx === chapters.length - 1;
}

function navigateChapter(step) {
  const select = document.getElementById("readerChapterSelect");
  const next = currentChapterIdx + step;
  if (next >= 0 && next < activeReaderBook._parsedChapters.length) {
    select.value = next;
    renderSelectedChapter();
    document
      .getElementById("eReaderBody")
      .scrollTo({ top: 0, behavior: "smooth" });
  }
}

function changeReaderFontSize(delta) {
  currentReaderFontRem = Math.min(
    1.6,
    Math.max(0.9, +(currentReaderFontRem + delta).toFixed(2)),
  );
  document.getElementById("eReaderPaper").style.fontSize =
    `${currentReaderFontRem}rem`;
}

function toggleReaderTheme() {
  document.getElementById("eReaderBody").classList.toggle("dark-theme");
}

function focusSearchBox(e) {
  const input = document.getElementById("mainSearchInput");
  if (input) {
    e.preventDefault();
    input.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => input.focus(), 300);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initDatabase();
  injectGlobalModals();
});
