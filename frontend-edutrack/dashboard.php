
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

    <title>Dashboard - EduTrack Hub</title>

    <link rel="stylesheet" href="assets/css/dashboard.css">
    <script src="assets/js/dashboard.js" defer></script>
</head>

<body>

<div class="app-layout">

    <!-- SIDEBAR -->
    <aside class="sidebar">

        <div class="sidebar-brand">
            <div class="brand-logo">E</div>
            <span>EduTrack Hub</span>
        </div>

        <div class="sidebar-caption">
            RUANG KERJA AKADEMIK
        </div>

        <nav class="sidebar-nav">

            <a href="dashboard.php" class="nav-item active">
                <span class="nav-icon">▦</span>
                Dashboard
            </a>

            <a href="tasks_page.php" class="nav-item">
                <span class="nav-icon">☷</span>
                Tugas Saya
            </a>

            <div class="nav-divider"></div>

            <div class="nav-section-label">FITUR LAINNYA</div>

            <a href="members.php" class="nav-item">
            <span class="nav-icon">♙</span>
             Anggota
            </a>

            <div class="nav-item disabled">
                <span class="nav-icon">▤</span>
                Papan Kanban
            </div>

            <div class="nav-item disabled">
                <span class="nav-icon">✓</span>
                Pusat Persetujuan
            </div>

            <div class="nav-item disabled">
                <span class="nav-icon">♙</span>
                Anggota
            </div>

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


    <!-- MAIN CONTENT -->
    <main class="main-content">

        <header class="topbar">

            <div>
                <div class="breadcrumb">
                    Dashboard
                </div>
                <div class="topbar-subtitle">
                    Ruang kerja akademik pribadi
                </div>
            </div>

            <div class="topbar-user">
                <div class="avatar small"><?= $initial ?></div>
                <span><?= $name ?></span>
            </div>

        </header>


        <section class="dashboard-content">

            <!-- WELCOME -->
            <div class="welcome-section">

                <div>
                    <span class="section-eyebrow">
                        DASHBOARD MAHASISWA
                    </span>

                    <h1>Selamat datang kembali, <?= $name ?>!</h1>

                    <p>
                        Kelola tugas kuliahmu dan pantau perkembangan
                        pekerjaan akademikmu di satu tempat.
                    </p>
                </div>

                <a href="create_task.php" class="primary-button">
                    + Tambah Tugas Individu
                </a>

            </div>


            <!-- STATISTICS -->
            <section class="stats-grid">

                <div class="stat-card">
                    <div class="stat-top">
                        <span class="stat-icon blue">☷</span>
                        <span class="stat-label">Belum Mulai</span>
                    </div>
                    <strong id="todoCount">-</strong>
                    <small>Tugas yang belum dikerjakan</small>
                </div>

                <div class="stat-card">
                    <div class="stat-top">
                        <span class="stat-icon orange">◷</span>
                        <span class="stat-label">Sedang Dikerjakan</span>
                    </div>
                    <strong id="progressCount">-</strong>
                    <small>Tugas dalam proses</small>
                </div>

                <div class="stat-card">
                    <div class="stat-top">
                        <span class="stat-icon green">✓</span>
                        <span class="stat-label">Selesai</span>
                    </div>
                    <strong id="doneCount">-</strong>
                    <small>Tugas berhasil dikumpulkan</small>
                </div>

                <div class="stat-card">
                    <div class="stat-top">
                        <span class="stat-icon purple">▦</span>
                        <span class="stat-label">Total Tugas</span>
                    </div>
                    <strong id="totalCount">-</strong>
                    <small>Seluruh tugas pribadimu</small>
                </div>

            </section>


            <!-- CONTENT GRID -->
            <div class="content-grid">

                <section class="task-section">

                    <div class="section-heading">
                        <div>
                            <h2>Tugas Individu</h2>
                            <p>Daftar tugas yang sedang kamu kelola.</p>
                        </div>

                        <a href="tasks_page.php" class="text-link">
                            Lihat semua →
                        </a>
                    </div>

                    <div id="taskList" class="task-list">

                        <div class="loading-card">
                            Memuat data tugas...
                        </div>

                    </div>

                </section>


                <!-- RIGHT PANEL -->
                <aside class="right-panel">

                    <div class="panel-card">

                        <div class="section-heading">
                            <div>
                                <h2>Progres Pribadi</h2>
                                <p>Ringkasan penyelesaian tugas.</p>
                            </div>
                        </div>

                        <div class="progress-number">
                            <strong id="completionRate">0%</strong>
                            <span>selesai</span>
                        </div>

                        <div class="progress-track">
                            <div id="progressBar" class="progress-fill"></div>
                        </div>

                        <div class="progress-detail">
                            <span>Persentase penyelesaian</span>
                            <strong id="completionDetail">0 dari 0 tugas</strong>
                        </div>

                    </div>


                    <div class="panel-card deadline-card">

                        <div class="section-heading">
                            <div>
                                <h2>Tenggat Terdekat</h2>
                                <p>Perhatikan batas pengumpulan.</p>
                            </div>
                        </div>

                        <div id="deadlineContent">
                            <p class="empty-text">
                                Memeriksa tenggat tugas...
                            </p>
                        </div>

                    </div>

                </aside>

            </div>


            <footer class="dashboard-footer">
                EduTrack Hub · Ruang Kerja Akademik Mahasiswa
            </footer>

        </section>

    </main>

</div>

</body>
</html>
