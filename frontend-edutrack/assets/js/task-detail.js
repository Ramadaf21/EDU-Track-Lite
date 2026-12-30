const app = document.getElementById("taskDetailApp");

const taskId = app.dataset.taskId;

const taskTitle = document.getElementById("taskTitle");
const courseName = document.getElementById("courseName");
const taskStatus = document.getElementById("taskStatus");
const taskDeadline = document.getElementById("taskDeadline");
const taskPriority = document.getElementById("taskPriority");
const taskDescription = document.getElementById("taskDescription");

const taskAttachments = document.getElementById("taskAttachments");
const submissionForm = document.getElementById("submissionForm");
const answerText = document.getElementById("answerText");
const answerFile = document.getElementById("answerFile");
const answerFileInfo = document.getElementById("answerFileInfo");

const submissionMessage = document.getElementById("submissionMessage");
const submissionStatus = document.getElementById("submissionStatus");
const submissionHistory = document.getElementById("submissionHistory");
const submitButton = document.getElementById("submitButton");

let currentHistory = [];

// Mengamankan teks dari data pengguna
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

// Membaca ObjectId MongoDB
function getId(value) {
    if (value && typeof value === "object" && value.$oid) {
        return value.$oid;
    }

    return String(value ?? "");
}

// Membaca tanggal MongoDB
function parseMongoDate(value) {
    if (!value) return null;

    if (typeof value === "object" && value.$date) {
        value = value.$date;

        if (typeof value === "object" && value.$numberLong) {
            value = Number(value.$numberLong);
        }
    }

    if (typeof value === "string" && /^\d+$/.test(value)) {
        value = Number(value);
    }

    const date = new Date(value);

    return Number.isNaN(date.getTime()) ? null : date;
}

// Format tanggal WIB
function formatDate(value) {
    const date = parseMongoDate(value);

    if (!date) return "Tidak ditentukan";

    return new Intl.DateTimeFormat("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Asia/Jakarta"
    }).format(date) + " WIB";
}

// Format ukuran file
function formatSize(bytes) {
    const size = Number(bytes || 0);

    if (size < 1024) return size + " B";
    if (size < 1024 * 1024) {
        return (size / 1024).toFixed(1) + " KB";
    }

    return (size / (1024 * 1024)).toFixed(2) + " MB";
}

// Label status tugas
function getTaskStatus(status) {
    return {
        todo: "Belum Mulai",
        in_progress: "Sedang Dikerjakan",
        done: "Selesai"
    }[status] || "Status lainnya";
}

// Pesan pada form
function showMessage(message, type = "error") {
    submissionMessage.textContent = message;
    submissionMessage.className = `form-message ${type}`;
    submissionMessage.hidden = false;
}

// =====================================
// MEMUAT MATA KULIAH
// =====================================

async function getCourseLabel(courseId) {
    try {
        const response = await fetch("api/courses.php", {
            credentials: "same-origin",
            cache: "no-store"
        });

        if (!response.ok) return "Tugas Individu";

        const result = await response.json();

        if (!result.success) return "Tugas Individu";

        const course = result.data.find(
            item => item.id === courseId
        );

        return course ? course.label : "Tugas Individu";

    } catch (error) {
        return "Tugas Individu";
    }
}

// =====================================
// MENAMPILKAN INFORMASI TUGAS
// =====================================

function renderTask(task) {
    taskTitle.textContent = task.title || "Tanpa Judul";

    taskDescription.textContent =
        task.description || "Belum ada instruksi tugas.";

    taskDeadline.textContent = formatDate(task.deadline);

    taskPriority.textContent = {
        high: "Tinggi",
        medium: "Sedang",
        low: "Rendah"
    }[task.priority] || "Normal";

    taskStatus.textContent = getTaskStatus(task.status);

    taskStatus.className =
        `status-badge status-${task.status}`;

    return getId(task.course_id);
}

// =====================================
// MENAMPILKAN FILE SOAL
// =====================================

function renderAttachments(files) {
    if (!Array.isArray(files) || files.length === 0) {
        taskAttachments.innerHTML = `
            <div class="empty-file">
                Belum ada materi atau file soal yang dilampirkan.
            </div>
        `;
        return;
    }

    taskAttachments.innerHTML = files.map(file => {
        const fileId = file.file_id || "";
        const name = escapeHTML(file.original_name || "File tugas");
        const size = formatSize(file.size);

        const downloadUrl =
            `api/download_task_file.php?task_id=${encodeURIComponent(taskId)}` +
            `&file_id=${encodeURIComponent(fileId)}`;

        return `
            <div class="attachment-item">

                <div class="attachment-info">

                    <div class="file-symbol">PDF</div>

                    <div>
                        <strong>${name}</strong>
                        <small>${escapeHTML(size)} · Materi Tugas</small>
                    </div>

                </div>

                <a
                    class="download-link"
                    href="${downloadUrl}"
                >
                    ↓ Unduh
                </a>

            </div>
        `;
    }).join("");
}

// =====================================
// MENAMPILKAN RIWAYAT PENGUMPULAN
// =====================================

function renderHistory(history) {
    currentHistory = Array.isArray(history) ? history : [];

    if (currentHistory.length === 0) {
        submissionHistory.innerHTML = `
            <div class="empty-file">
                Belum ada riwayat pengumpulan tugas.
            </div>
        `;

        submissionStatus.className = "submission-status pending";

        submissionStatus.textContent =
            "Belum Dikumpulkan. Setelah dikumpulkan, tugas individu langsung berstatus Selesai.";

        submitButton.textContent = "Kumpulkan Tugas";

        return;
    }

    const activeSubmission = currentHistory.find(
        item => item.status === "active"
    );

    if (activeSubmission) {
        submissionStatus.className =
            "submission-status completed";

        submissionStatus.textContent =
            `Sudah Dikumpulkan · Versi ${activeSubmission.version}. ` +
            "Kamu masih dapat mengumpulkan ulang jika perlu.";

        submitButton.textContent = "Kumpulkan Ulang";

    } else {
        submissionStatus.className =
            "submission-status pending";

        submissionStatus.textContent =
            "Belum ada pengumpulan aktif.";

        submitButton.textContent = "Kumpulkan Tugas";
    }

    submissionHistory.innerHTML = currentHistory.map(item => {
        const statusLabel = item.status === "active"
            ? "Versi Aktif"
            : item.status === "superseded"
                ? "Versi Sebelumnya"
                : item.status;

        const statusClass = item.status === "active"
            ? "status-done"
            : "status-todo";

        const text = item.answer_text
            ? `<p>${escapeHTML(item.answer_text)}</p>`
            : `<p>Tidak ada jawaban teks.</p>`;

        const files = Array.isArray(item.files)
            ? item.files
            : [];

        const fileHTML = files.map(file => {
            const downloadUrl =
                `api/download_submission_file.php?submission_id=${encodeURIComponent(item.submission_id)}` +
                `&file_id=${encodeURIComponent(file.file_id)}`;

            return `
                <a href="${downloadUrl}">
                    ↓ ${escapeHTML(file.name || "Unduh file")}
                </a>
            `;
        }).join("");

        return `
            <article class="history-item">

                <div class="history-top">
                    <strong>Pengumpulan Versi ${escapeHTML(item.version)}</strong>

                    <span class="status-badge ${statusClass}">
                        ${escapeHTML(statusLabel)}
                    </span>
                </div>

                ${text}

                <div class="history-meta">
                    Dikumpulkan: ${escapeHTML(formatDate(item.submitted_at))}
                </div>

                <div class="history-files">
                    ${fileHTML}
                </div>

            </article>
        `;
    }).join("");
}

// =====================================
// MEMUAT DETAIL DAN RIWAYAT
// =====================================

async function loadTaskDetail() {
    try {
        const detailResponse = await fetch(
            `api/task_detail.php?id=${encodeURIComponent(taskId)}`,
            {
                credentials: "same-origin",
                cache: "no-store"
            }
        );

        if (detailResponse.status === 401) {
            window.location.replace("index.php");
            return;
        }

        const detailResult = await detailResponse.json();

        if (!detailResponse.ok || !detailResult.success) {
            throw new Error(
                detailResult.message || "Tugas tidak ditemukan."
            );
        }

        const task = detailResult.data;

        if (task.task_type !== "individual") {
            throw new Error("Halaman ini hanya untuk tugas individu.");
        }

        const courseId = renderTask(task);

        courseName.textContent = await getCourseLabel(courseId);

        renderAttachments(task.attachments);

        const historyResponse = await fetch(
            `api/submission_history.php?task_id=${encodeURIComponent(taskId)}`,
            {
                credentials: "same-origin",
                cache: "no-store"
            }
        );

        if (historyResponse.status === 401) {
            window.location.replace("index.php");
            return;
        }

        const historyResult = await historyResponse.json();

        if (!historyResponse.ok || !historyResult.success) {
            throw new Error(
                historyResult.message || "Riwayat gagal dimuat."
            );
        }

        renderHistory(historyResult.data);

    } catch (error) {
        taskTitle.textContent = "Gagal memuat tugas";
        taskDescription.textContent = error.message;

        taskAttachments.innerHTML = `
            <div class="empty-file">
                ${escapeHTML(error.message)}
            </div>
        `;

        console.error(error);
    }
}

// =====================================
// JUMLAH KARAKTER JAWABAN
// =====================================

answerText.addEventListener("input", () => {
    document.getElementById("characterCount").textContent =
        answerText.value.length;
});

// =====================================
// FILE JAWABAN TERPILIH
// =====================================

answerFile.addEventListener("change", () => {
    const file = answerFile.files[0];

    if (!file) {
        answerFileInfo.textContent = "";
        return;
    }

    answerFileInfo.textContent =
        `File terpilih: ${file.name} (${formatSize(file.size)})`;
});

// =====================================
// MENGUMPULKAN / MENGUMPULKAN ULANG
// =====================================

submissionForm.addEventListener("submit", async event => {
    event.preventDefault();

    const answer = answerText.value.trim();
    const file = answerFile.files[0];

    if (!answer && !file) {
        showMessage(
            "Tuliskan jawaban atau pilih file terlebih dahulu."
        );
        return;
    }

    if (file && file.size > 10 * 1024 * 1024) {
        showMessage("Ukuran file maksimal 10 MB.");
        return;
    }

    const confirmed = confirm(
        "Kumpulkan tugas sekarang? Pengumpulan sebelumnya akan tetap tersimpan dalam riwayat."
    );

    if (!confirmed) return;

    submitButton.disabled = true;
    submitButton.textContent = "Mengunggah...";

    const formData = new FormData();

    formData.append("task_id", taskId);
    formData.append("answer_text", answer);

    if (file) {
        formData.append("file", file);
    }

    try {
        const response = await fetch("api/submit_task.php", {
            method: "POST",
            credentials: "same-origin",
            body: formData
        });

        if (response.status === 401) {
            window.location.replace("index.php");
            return;
        }

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(
                result.message || "Pengumpulan gagal."
            );
        }

        showMessage(
            `Tugas berhasil dikumpulkan. Versi ${result.version}.`,
            "success"
        );

        submissionForm.reset();

        answerFileInfo.textContent = "";

        document.getElementById("characterCount").textContent = "0";

        await loadTaskDetail();

    } catch (error) {
        showMessage(error.message);

    } finally {
        submitButton.disabled = false;

        if (currentHistory.some(item => item.status === "active")) {
            submitButton.textContent = "Kumpulkan Ulang";
        } else {
            submitButton.textContent = "Kumpulkan Tugas";
        }
    }
});

// =====================================
// LOGOUT
// =====================================

document.getElementById("logoutButton").addEventListener(
    "click",
    async () => {
        try {
            const response = await fetch("api/logout.php", {
                method: "POST",
                credentials: "same-origin"
            });

            const result = await response.json();

            if (result.success) {
                window.location.replace("index.php");
            } else {
                alert("Logout gagal.");
            }

        } catch (error) {
            alert("Tidak dapat menghubungi server.");
        }
    }
);

// MULAI
loadTaskDetail();