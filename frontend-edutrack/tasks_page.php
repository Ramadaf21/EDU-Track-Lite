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

    <title>Tugas Saya - EduTrack Hub</title>

    <link rel="stylesheet" href="assets/css/dashboard.css">
    <link rel="stylesheet" href="assets/css/tasks.css">

    <script src="assets/js/tasks.js" defer></script>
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

            <a href="tasks_page.php" class="nav-item active">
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

            <a href="members.php" class="nav-item">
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
                <div class="breadcrumb">Tugas Saya</div>
                <div class="topbar-subtitle">
                    Kelola seluruh tugas individu
                </div>
            </div>

            <div class="topbar-user">
                <div class="avatar small"><?= $initial ?></div>
                <span><?= $name ?></span>
            </div>

        </header>


        <section class="dashboard-content">

            <div class="welcome-section">

                <div>
                    <span class="section-eyebrow">
                        RUANG TUGAS INDIVIDU PRIBADI
                    </span>

                    <h1>Tugas Saya</h1>

                    <p>
                        Atur tenggat, kelola materi, dan kumpulkan
                        tugas kuliahmu secara mandiri.
                    </p>
                </div>

                <a href="create_task.php" class="primary-button">
                    + Tambah Tugas Individu
                </a>

            </div>


            <div class="task-filter-card">

                <div class="task-filter-top">
                    <div>
                        <h2>Daftar Tugas</h2>
                        <p>Seluruh tugas individu milikmu.</p>
                    </div>

                    <div class="task-total">
                        <strong id="taskTotal">0</strong>
                        <span>tugas</span>
                    </div>
                </div>


                <div class="filter-row">

                    <button class="filter-button active"
                        data-filter="all">
                        Semua
                        <span id="countAll">0</span>
                    </button>

                    <button class="filter-button"
                        data-filter="todo">
                        Belum Mulai
                        <span id="countTodo">0</span>
                    </button>

                    <button class="filter-button"
                        data-filter="in_progress">
                        Sedang Dikerjakan
                        <span id="countProgress">0</span>
                    </button>

                    <button class="filter-button"
                        data-filter="done">
                        Selesai
                        <span id="countDone">0</span>
                    </button>

                </div>


                <div class="search-row">

                    <div class="search-box">
                        <span>⌕</span>

                        <input
                            type="search"
                            id="searchInput"
                            placeholder="Cari mata kuliah atau tugas..."
                        >
                    </div>

                </div>


                <div id="tasksContainer" class="tasks-grid">

                    <div class="loading-card">
                        Memuat daftar tugas...
                    </div>

                </div>

            </div>


            <footer class="dashboard-footer">
                EduTrack Hub · Ruang Kerja Akademik Mahasiswa
            </footer>

        </section>

    </main>

</div>

</body>
</html>