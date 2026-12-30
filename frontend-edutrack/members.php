<?php

session_start();

if (empty($_SESSION['user_id'])) {
    header('Location: index.php');
    exit;
}

$name = htmlspecialchars(
    $_SESSION['user_name'] ?? 'Mahasiswa',
    ENT_QUOTES,
    'UTF-8'
);

$initial = strtoupper(substr(
    $_SESSION['user_name'] ?? 'M',
    0,
    1
));
?>

<!DOCTYPE html>
<html lang="id">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Anggota - EduTrack Hub</title>

    <link rel="stylesheet" href="assets/css/dashboard.css">
    <link rel="stylesheet" href="assets/css/members.css">

    <script src="assets/js/members.js" defer></script>
</head>

<body>

<div class="app-layout">

    <aside class="sidebar">

        <div class="sidebar-brand">
            <div class="brand-logo">E</div>
            <span>EduTrack Hub</span>
        </div>

        <div class="sidebar-caption">
            RUANG KERJA AKADEMIK
        </div>

        <nav class="sidebar-nav">

            <a href="dashboard.php" class="nav-item">
                <span class="nav-icon">▦</span>
                Dashboard
            </a>

            <a href="tasks_page.php" class="nav-item">
                <span class="nav-icon">☷</span>
                Tugas Saya
            </a>

            <div class="nav-divider"></div>

            <div class="nav-section-label">FITUR LAINNYA</div>

            <div class="nav-item disabled">
                <span class="nav-icon">◫</span>
                Ruang Proyek
                <span class="disabled-label">Ditunda</span>
            </div>

            <div class="nav-item disabled">
                <span class="nav-icon">▤</span>
                Papan Kanban
            </div>

            <div class="nav-item disabled">
                <span class="nav-icon">✓</span>
                Pusat Persetujuan
            </div>

            <a href="members.php" class="nav-item active">
                <span class="nav-icon">♙</span>
                Anggota
            </a>

        </nav>

        <div class="sidebar-bottom">

            <div class="profile-mini">

                <div class="avatar"><?= $initial ?></div>

                <div class="profile-mini-info">
                    <strong><?= $name ?></strong>
                    <small>Mahasiswa</small>
                </div>

            </div>

            <button id="logoutButton" class="logout-button">
                ⇥ Keluar
            </button>

        </div>

    </aside>


    <main class="main-content">

        <header class="topbar">

            <div>
                <div class="breadcrumb">Anggota</div>

                <div class="topbar-subtitle">
                    Daftar mahasiswa EduTrack Hub
                </div>
            </div>

            <div class="topbar-user">
                <div class="avatar small"><?= $initial ?></div>
                <span><?= $name ?></span>
            </div>

        </header>


        <section class="dashboard-content">

            <div class="members-heading">

                <div>
                    <span class="section-eyebrow">
                        KOMUNITAS AKADEMIK
                    </span>

                    <h1>Anggota EduTrack</h1>

                    <p>
                        Lihat mahasiswa yang telah terdaftar
                        dalam ruang kerja akademik.
                    </p>
                </div>

            </div>


            <section class="members-panel">

                <div class="members-panel-heading">

                    <div>
                        <h2>Daftar Mahasiswa</h2>

                        <p>
                            Informasi anggota yang terdaftar di sistem.
                        </p>
                    </div>

                    <div class="member-count">
                        <strong id="memberCount">0</strong>
                        <span>Mahasiswa</span>
                    </div>

                </div>


                <div class="members-search">

                    <span>⌕</span>

                    <input
                        type="search"
                        id="memberSearch"
                        placeholder="Cari nama, NIM, atau program studi..."
                    >

                </div>


                <div id="membersContainer">

                    <div class="members-loading">
                        Memuat data anggota...
                    </div>

                </div>

            </section>


            <footer class="dashboard-footer">
                EduTrack Hub · Ruang Kerja Akademik Mahasiswa
            </footer>

        </section>

    </main>

</div>

</body>
</html>