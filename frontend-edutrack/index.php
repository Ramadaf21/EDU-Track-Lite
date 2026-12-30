
<?php

session_start();

if (!empty($_SESSION['user_id'])) {
    header('Location: dashboard.php');
    exit;
}
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>EduTrack Hub - Masuk</title>
    <link rel="stylesheet" href="assets/css/auth.css">
    <script src="assets/js/auth.js" defer></script>
</head>
<body>

<div class="auth-container">

    <section class="brand-panel">
        <div class="brand">
            <div class="brand-logo">E</div>
            <h2>EduTrack Hub</h2>
        </div>

        <div class="brand-content">
            <span class="eyebrow">RUANG KERJA AKADEMIK</span>
            <h1>Kelola tugas kuliahmu dengan lebih terarah.</h1>
            <p>
                Satu ruang untuk mengatur tugas, mengelola materi,
                dan memantau perkembangan akademikmu.
            </p>

            <div class="brand-decoration">
                <div class="decoration-card">
                    <span class="decoration-icon">✓</span>
                    <div>
                        <strong>Tugas lebih terorganisir</strong>
                        <small>Semua pekerjaan dalam satu tempat</small>
                    </div>
                </div>
                <div class="decoration-card">
                    <span class="decoration-icon">↑</span>
                    <div>
                        <strong>Progres lebih terpantau</strong>
                        <small>Ketahui perkembangan tugasmu</small>
                    </div>
                </div>
            </div>
        </div>

        <div class="brand-footer">
            EduTrack Hub · Edisi Mahasiswa
        </div>
    </section>

    <main class="form-panel">

        <div class="form-wrapper">

            <div class="form-heading">
                <h2 id="formTitle">Selamat datang kembali</h2>
                <p id="formSubtitle">
                    Masuk menggunakan email kampus untuk membuka ruang kerjamu.
                </p>
            </div>

            <div class="auth-tabs">
                <button class="auth-tab active" id="loginTab" type="button">
                    Masuk
                </button>
                <button class="auth-tab" id="registerTab" type="button">
                    Buat Akun
                </button>
            </div>

            <div id="message" class="message" role="status" hidden></div>

            <!-- FORM LOGIN -->
            <form id="loginForm">

                <div class="field">
                    <label for="loginEmail">Email Kampus</label>
                    <input
                        type="email"
                        id="loginEmail"
                        name="email"
                        placeholder="nama@email.com"
                        required
                    >
                </div>

                <div class="field">
                    <div class="label-row">
                        <label for="loginPassword">Kata Sandi</label>
                        <span class="muted-small">Lupa kata sandi?</span>
                    </div>

                    <input
                        type="password"
                        id="loginPassword"
                        name="password"
                        placeholder="Masukkan kata sandi"
                        required
                    >
                </div>

                <button class="primary-button" type="submit">
                    Masuk ke EduTrack
                </button>

            </form>

            <!-- FORM REGISTER -->
            <form id="registerForm" hidden>

                <div class="field">
                    <label for="registerName">Nama Lengkap</label>
                    <input
                        type="text"
                        id="registerName"
                        name="name"
                        placeholder="Nama lengkap"
                        maxlength="100"
                        required
                    >
                </div>

                <div class="field">
                    <label for="registerEmail">Email Kampus</label>
                    <input
                        type="email"
                        id="registerEmail"
                        name="email"
                        placeholder="nama@email.com"
                        required
                    >
                </div>

                <div class="field">
                    <label for="studentId">NIM</label>
                    <input
                        type="text"
                        id="studentId"
                        name="student_id"
                        placeholder="Nomor Induk Mahasiswa"
                        required
                    >
                </div>

                <div class="field">
                    <label for="programStudy">Program Studi</label>
                    <input
                        type="text"
                        id="programStudy"
                        name="program_study"
                        placeholder="Contoh: Teknik Informatika"
                        required
                    >
                </div>

                <div class="field">
                    <label for="registerPassword">Kata Sandi</label>
                    <input
                        type="password"
                        id="registerPassword"
                        name="password"
                        placeholder="Minimal 8 karakter"
                        minlength="8"
                        required
                    >
                </div>

                <button class="primary-button" type="submit">
                    Buat Akun
                </button>

            </form>

            <p class="form-footer">
                Dengan menggunakan EduTrack Hub, kamu dapat mengelola
                aktivitas akademikmu secara mandiri.
            </p>

        </div>

    </main>

</div>

</body>
</html>
