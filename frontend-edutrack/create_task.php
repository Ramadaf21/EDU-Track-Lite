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

    <title>Tambah Tugas Individu - EduTrack Hub</title>

    <link rel="stylesheet" href="assets/css/dashboard.css">
    <link rel="stylesheet" href="assets/css/tasks.css">
    <link rel="stylesheet" href="assets/css/create-task.css">

    <script src="assets/js/create-task.js" defer></script>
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


    <main class="main-content">

        <header class="topbar">

            <div>
                <div class="breadcrumb">
                    Tugas Saya / Buat Tugas Individu
                </div>

                <div class="topbar-subtitle">
                    Buat dan atur tugas akademik pribadi
                </div>
            </div>

            <div class="topbar-user">
                <div class="avatar small"><?= $initial ?></div>
                <span><?= $name ?></span>
            </div>

        </header>


        <section class="dashboard-content">

            <div class="form-page-heading">

                <div>
                    <span class="section-eyebrow">
                        TUGAS PRIBADI
                    </span>

                    <h1>Tambah Tugas Individu</h1>

                    <p>
                        Atur detail tugas dan lampirkan materi
                        sebelum mulai mengerjakannya.
                    </p>
                </div>

                <a href="tasks_page.php" class="cancel-link">
                    ← Kembali
                </a>

            </div>


            <form id="createTaskForm" class="create-task-card">

                <div class="form-section-heading">
                    <h2>Informasi Tugas</h2>

                    <p>
                        Isi informasi tugas yang ingin kamu kelola.
                    </p>
                </div>


                <div class="form-grid">

                    <div class="form-field full-width">

                        <label for="title">
                            Judul Tugas <span>*</span>
                        </label>

                        <input
                            type="text"
                            id="title"
                            name="title"
                            placeholder="Contoh: Latihan Soal Aljabar Linear Bab 7"
                            maxlength="150"
                            required
                        >

                    </div>


                    <div class="form-field">

                        <label for="courseId">
                            Mata Kuliah <span>*</span>
                        </label>

                        <select id="courseId" name="course_id" required>

                            <option value="">
                                Memuat mata kuliah...
                            </option>

                        </select>

                    </div>


                    <div class="form-field">

                        <label for="deadline">
                            Tenggat Waktu
                        </label>

                        <input
                            type="datetime-local"
                            id="deadline"
                            name="deadline"
                        >

                    </div>


                    <div class="form-field full-width">

                        <label>
                            Prioritas <span>*</span>
                        </label>

                        <div class="priority-options">

                            <label class="priority-option">
                                <input
                                    type="radio"
                                    name="priority"
                                    value="low"
                                >
                                <span>Rendah</span>
                            </label>

                            <label class="priority-option selected">
                                <input
                                    type="radio"
                                    name="priority"
                                    value="medium"
                                    checked
                                >
                                <span>Sedang</span>
                            </label>

                            <label class="priority-option">
                                <input
                                    type="radio"
                                    name="priority"
                                    value="high"
                                >
                                <span>Tinggi</span>
                            </label>

                        </div>

                    </div>


                    <div class="form-field full-width">

                        <label for="description">
                            Deskripsi Tugas
                        </label>

                        <textarea
                            id="description"
                            name="description"
                            rows="5"
                            placeholder="Tuliskan instruksi, ruang lingkup, dan ketentuan pengerjaan tugas..."
                        ></textarea>

                    </div>


                    <div class="form-field full-width">

                        <label for="taskFile">
                            Materi atau File Soal
                        </label>

                        <div class="upload-box">

                            <input
                                type="file"
                                id="taskFile"
                                name="file"
                                accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.jpg,.jpeg,.png"
                            >

                            <div class="upload-content">
                                <span class="upload-symbol">↑</span>

                                <strong>Pilih file atau seret ke sini</strong>

                                <small>
                                    PDF, DOCX, XLSX, PPTX, JPG, PNG · Maksimal 10 MB
                                </small>
                            </div>

                        </div>

                        <div id="selectedFile" class="selected-file"></div>

                    </div>

                </div>


                <div id="formMessage" class="form-message" hidden></div>


                <div class="form-actions">

                    <a href="tasks_page.php" class="secondary-button">
                        Batal
                    </a>

                    <button
                        type="submit"
                        id="saveTaskButton"
                        class="primary-button"
                    >
                        Simpan Tugas
                    </button>

                </div>

            </form>


            <footer class="dashboard-footer">
                EduTrack Hub · Ruang Kerja Akademik Mahasiswa
            </footer>

        </section>

    </main>

</div>

</body>
</html>