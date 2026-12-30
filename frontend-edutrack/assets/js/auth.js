
const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const formTitle = document.getElementById("formTitle");
const formSubtitle = document.getElementById("formSubtitle");
const messageBox = document.getElementById("message");

function showMessage(message, type = "error") {
    messageBox.textContent = message;
    messageBox.className = `message ${type}`;
    messageBox.hidden = false;
}

function switchTab(type) {
    const isLogin = type === "login";

    loginForm.hidden = !isLogin;
    registerForm.hidden = isLogin;

    loginTab.classList.toggle("active", isLogin);
    registerTab.classList.toggle("active", !isLogin);

    formTitle.textContent = isLogin
        ? "Selamat datang kembali"
        : "Buat akun EduTrack";

    formSubtitle.textContent = isLogin
        ? "Masuk menggunakan email kampus untuk membuka ruang kerjamu."
        : "Lengkapi data berikut untuk mulai mengelola tugas kuliahmu.";

    messageBox.hidden = true;
}

loginTab.addEventListener("click", () => switchTab("login"));
registerTab.addEventListener("click", () => switchTab("register"));

async function sendRequest(endpoint, payload) {
    const response = await fetch(`api/${endpoint}`, {
        method: "POST",
        credentials: "same-origin",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(result.message || "Permintaan gagal.");
    }

    return result;
}

// LOGIN
loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const button = loginForm.querySelector("button[type=submit]");
    button.disabled = true;
    button.textContent = "Memproses...";

    const payload = {
        email: document.getElementById("loginEmail").value,
        password: document.getElementById("loginPassword").value
    };

    try {
        await sendRequest("login.php", payload);

        showMessage("Login berhasil. Membuka Dashboard...", "success");

        window.location.href = "dashboard.php";

    } catch (error) {
        showMessage(error.message);

    } finally {
        button.disabled = false;
        button.textContent = "Masuk ke EduTrack";
    }
});

// REGISTER
registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const button = registerForm.querySelector("button[type=submit]");
    button.disabled = true;
    button.textContent = "Membuat akun...";

    const payload = {
        name: document.getElementById("registerName").value,
        email: document.getElementById("registerEmail").value,
        student_id: document.getElementById("studentId").value,
        program_study: document.getElementById("programStudy").value,
        password: document.getElementById("registerPassword").value
    };

    try {
        const result = await sendRequest("register.php", payload);

        showMessage(
            "Registrasi berhasil. Silakan masuk menggunakan akunmu.",
            "success"
        );

        registerForm.reset();

        setTimeout(() => {
            switchTab("login");
            document.getElementById("loginEmail").value = payload.email;
        }, 1200);

    } catch (error) {
        showMessage(error.message);

    } finally {
        button.disabled = false;
        button.textContent = "Buat Akun";
    }
});
