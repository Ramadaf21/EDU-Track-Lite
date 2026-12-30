<?php

session_start();

if (empty($_SESSION['user_id'])) {
    header('Location: index.php');
    exit;
}

$taskId = $_GET['id'] ?? '';

if (!is_string($taskId) ||
    !preg_match('/^[a-f0-9]{24}$/i', $taskId)) {
    header('Location: tasks_page.php');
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

    <title>Detail Tugas - EduTrack Hub</title>

    <link rel="stylesheet" href="assets/css/dashboard.css">
    <link rel="stylesheet" href="assets/css/task-detail.css">

    <script src="assets/js/task-detail.js" defer></script>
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


    <!-- MAIN CONTENT -->
    <main class="main-content" id="taskDetailApp"
          data-task-id="<?= htmlspecialchars($taskId, ENT_QUOTES, 'UTF-8') ?>">

        <header class="topbar">

            <div>
                <div class="breadcrumb">
                    Tugas Saya / Detail Tugas
                </div>

                <div class="topbar-subtitle">
                    Ruang pengerjaan tugas individu
                </div>
            </div>

            <div class="topbar-user">
                <div class="avatar small"><?= $initial ?></div>
                <span><?= $name ?></span>
            </div>

        </header>


        <section class="dashboard-content">

            <a href="tasks_page.php" class="detail-back">
                ← Kembali ke Tugas Saya
            </a>


            <!-- INFORMASI TUGAS -->
            <section class="detail-header">

                <div class="detail-header-top">

                    <div>
                        <span class="section-eyebrow">
                            TUGAS INDIVIDU
                        </span>

                        <h1 id="taskTitle">Memuat tugas...</h1>

                        <p id="courseName">
                            Memuat mata kuliah...
                        </p>
                    </div>

                    <span id="taskStatus" class="status-badge status-todo">
                        Memuat...
                    </span>

                </div>

                <div class="detail-meta">

                    <div class="meta-item">
                        <small>TENGGAT WAKTU</small>
                        <strong id="taskDeadline">-</strong>
                    </div>

                    <div class="meta-item">
                        <small>PRIORITAS</small>
                        <strong id="taskPriority">-</strong>
                    </div>

                    <div class="meta-item">
                        <small>JENIS TUGAS</small>
                        <strong>Tugas Individu</strong>
                    </div>

                </div>

                <p class="personal-note">
                    Dikelola secara pribadi. Tugas selesai langsung setelah
                    dikumpulkan tanpa persetujuan ketua kelompok.
                </p>

            </section>


            <!-- INSTRUKSI -->
            <section class="detail-section">

                <div class="detail-section-heading">
                    <div>
                        <span class="section-eyebrow">PETUNJUK PENGERJAAN</span>
                        <h2>Instruksi Tugas</h2>
                    </div>
                </div>

                <div id="taskDescription" class="instruction-content">
                    Memuat instruksi tugas...
                </div>

            </section>


            <!-- MATERI DAN FILE SOAL -->
            <section class="detail-section">

                <div class="detail-section-heading">
                    <div>
                        <span class="section-eyebrow">REFERENSI</span>
                        <h2>Materi atau File Soal</h2>

                        <p>
                            Unduh materi berikut untuk membantu pengerjaan tugas.
                        </p>
                    </div>
                </div>

                <div id="taskAttachments" class="attachment-list">
                    <p class="loading-text">Memuat file tugas...</p>
                </div>

            </section>


            <!-- FORM PENGUMPULAN -->
            <section class="detail-section submission-section">

                <div class="detail-section-heading">
                    <div>
                        <span class="section-eyebrow">PENGERJAAN PRIBADI</span>
                        <h2>Jawaban Tugas</h2>

                        <p>
                            Tuliskan jawaban langsung atau unggah file hasil
                            pengerjaan. Kamu juga boleh mengirim keduanya.
                        </p>
                    </div>
                </div>


                <form id="submissionForm">

                    <div class="answer-field">

                        <label for="answerText">
                            Jawaban atau Catatan Pengerjaan
                        </label>

                        <textarea
                            id="answerText"
                            name="answer_text"
                            rows="7"
                            maxlength="10000"
                            placeholder="Tuliskan jawaban atau proses pengerjaanmu di sini..."
                        ></textarea>

                        <div class="character-count">
                            <span id="characterCount">0</span> / 10.000 karakter
                        </div>

                    </div>


                    <div class="answer-field">

                        <label for="answerFile">
                            Upload Hasil Pengerjaan
                        </label>

                        <div class="submission-upload">

                            <input
                                type="file"
                                id="answerFile"
                                name="file"
                                accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.jpg,.jpeg,.png"
                            >

                            <div class="submission-upload-content">

                                <span class="upload-symbol">↑</span>

                                <strong>
                                    Pilih file atau seret ke sini
                                </strong>

                                <small>
                                    PDF, DOCX, XLSX, PPTX, gambar · Maksimal 10 MB
                                </small>

                            </div>

                        </div>

                        <div id="answerFileInfo" class="selected-file"></div>

                    </div>


                    <div class="submission-notice">
                        <strong>Informasi pengumpulan</strong>

                        <p>
                            Pengumpulan tugas individu bersifat pribadi.
                            Setelah berhasil dikumpulkan, status tugas berubah
                            menjadi selesai.
                        </p>

                        <p>
                            Pengumpulan ulang akan membuat versi baru.
                            Riwayat versi sebelumnya tetap tersimpan.
                        </p>
                    </div>


                    <div id="submissionMessage"
                         class="form-message"
                         hidden>
                    </div>


                    <div class="submission-actions">

                        <button
                            type="submit"
                            id="submitButton"
                            class="submit-task-button"
                        >
                            Kumpulkan Tugas
                        </button>

                    </div>

                </form>

            </section>


            <!-- STATUS -->
            <section class="detail-section">

                <div class="detail-section-heading">
                    <div>
                        <span class="section-eyebrow">STATUS</span>
                        <h2>Status Pengumpulan</h2>
                    </div>
                </div>

                <div id="submissionStatus" class="submission-status">
                    Memeriksa status pengumpulan...
                </div>

            </section>


            <!-- RIWAYAT -->
            <section class="detail-section">

                <div class="detail-section-heading">
                    <div>
                        <span class="section-eyebrow">CATATAN PENGERJAAN</span>
                        <h2>Riwayat Pengumpulan</h2>

                        <p>
                            Semua versi pengumpulan tersimpan di sini.
                        </p>
                    </div>
                </div>

                <div id="submissionHistory" class="history-list">
                    <p class="loading-text">Memuat riwayat...</p>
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