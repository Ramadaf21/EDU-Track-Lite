
const taskList = document.getElementById("taskList");

const todoCount = document.getElementById("todoCount");
const progressCount = document.getElementById("progressCount");
const doneCount = document.getElementById("doneCount");
const totalCount = document.getElementById("totalCount");

const completionRate = document.getElementById("completionRate");
const completionDetail = document.getElementById("completionDetail");
const progressBar = document.getElementById("progressBar");

const deadlineContent = document.getElementById("deadlineContent");

// Mengamankan teks sebelum ditampilkan ke HTML
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

// Mengambil ObjectId dari format MongoDB Extended JSON
function getId(value) {
    if (!value) return "";

    if (typeof value === "object" && value.$oid) {
        return value.$oid;
    }

    return String(value);
}

// Mengubah tanggal MongoDB menjadi Date JavaScript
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

// Format tanggal Indonesia dengan WIB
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

// Label status tugas
function getStatus(status) {
    const statuses = {
        todo: "Belum Mulai",
        in_progress: "Sedang Dikerjakan",
        done: "Selesai"
    };

    return statuses[status] || "Status lainnya";
}

// Prioritas tugas
function getPriority(priority) {
    const priorities = {
        high: "Tinggi",
        medium: "Sedang",
        low: "Rendah"
    };

    return priorities[priority] || "Normal";
}

// Urutkan tugas berdasarkan deadline
function sortTasks(tasks) {
    return [...tasks].sort((a, b) => {
        const dateA = parseMongoDate(a.deadline);
        const dateB = parseMongoDate(b.deadline);

        if (!dateA && !dateB) return 0;
        if (!dateA) return 1;
        if (!dateB) return -1;

        return dateA - dateB;
    });
}

// Membuat kartu tugas
function renderTask(task) {
    const taskId = getId(task._id);

    const title = escapeHTML(task.title);
    const description = escapeHTML(
        task.description || "Belum ada deskripsi tugas."
    );

    const status = escapeHTML(getStatus(task.status));
    const priority = escapeHTML(getPriority(task.priority));

    const deadline = formatDate(task.deadline);

    const statusClass = [
        "todo",
        "in_progress",
        "done"
    ].includes(task.status) ? task.status : "todo";

    return `
        <article class="task-card">

            <div class="task-card-top">

                <div>
                    <div class="task-category">
                        TUGAS INDIVIDU
                    </div>

                    <h3 class="task-title">${title}</h3>
                </div>

                <span class="status-badge status-${statusClass}">
                    ${status}
                </span>

            </div>

            <p class="task-description">
                ${description}
            </p>

            <div class="task-meta">

                <span>◷ ${escapeHTML(deadline)}</span>

                <span class="priority-label priority-${escapeHTML(task.priority)}">
                    Prioritas: ${priority}
                </span>

            </div>

            <a
                href="task_detail_page.php?id=${encodeURIComponent(taskId)}"
                class="task-open"
            >
                Buka detail tugas →
            </a>

        </article>
    `;
}

// Menampilkan tenggat terdekat
function renderDeadline(tasks) {
    const incompleteTasks = tasks.filter(task => {
        return task.status !== "done" && parseMongoDate(task.deadline);
    });

    const ordered = sortTasks(incompleteTasks);

    if (ordered.length === 0) {
        deadlineContent.innerHTML = `
            <p class="empty-text">
                Belum ada tenggat tugas yang perlu diperhatikan.
            </p>
        `;
        return;
    }

    const task = ordered[0];

    deadlineContent.innerHTML = `
        <div class="deadline-title">
            ${escapeHTML(task.title)}
        </div>

        <div class="deadline-date">
            ◷ ${escapeHTML(formatDate(task.deadline))}
        </div>

        <a
            class="task-open"
            href="task_detail_page.php?id=${encodeURIComponent(getId(task._id))}"
        >
            Lihat tugas →
        </a>
    `;
}

// Mengisi ringkasan dashboard
function renderStatistics(tasks) {
    const total = tasks.length;

    const todo = tasks.filter(task => task.status === "todo").length;

    const progress = tasks.filter(
        task => task.status === "in_progress"
    ).length;

    const done = tasks.filter(
        task => task.status === "done"
    ).length;

    const percentage = total > 0
        ? Math.round((done / total) * 100)
        : 0;

    todoCount.textContent = todo;
    progressCount.textContent = progress;
    doneCount.textContent = done;
    totalCount.textContent = total;

    completionRate.textContent = percentage + "%";
    completionDetail.textContent = `${done} dari ${total} tugas`;

    progressBar.style.width = percentage + "%";
}

// Mengambil data dari PHP API
async function loadDashboard() {
    try {
        const response = await fetch("api/tasks.php", {
            method: "GET",
            credentials: "same-origin",
            headers: {
                "Accept": "application/json"
            },
            cache: "no-store"
        });

        if (response.status === 401) {
            window.location.replace("index.php");
            return;
        }

        if (!response.ok) {
            throw new Error("Gagal mengambil data tugas.");
        }

        const result = await response.json();

        if (!result.success || !Array.isArray(result.data)) {
            throw new Error("Format data tugas tidak sesuai.");
        }

        const tasks = sortTasks(result.data);

        renderStatistics(tasks);
        renderDeadline(tasks);

        if (tasks.length === 0) {
            taskList.innerHTML = `
                <div class="loading-card">
                    <strong>Belum ada tugas pribadi.</strong>
                    <p>Tambahkan tugas pertamamu untuk mulai mengelola pekerjaan kuliah.</p>
                </div>
            `;
            return;
        }

        taskList.innerHTML = tasks.map(renderTask).join("");

    } catch (error) {
        taskList.innerHTML = `
            <div class="loading-card">
                Gagal memuat tugas: ${escapeHTML(error.message)}
                <br><br>
                Silakan muat ulang halaman.
            </div>
        `;

        console.error(error);
    }
}

// Logout
document.getElementById("logoutButton").addEventListener(
    "click",
    async () => {
        const button = document.getElementById("logoutButton");

        button.disabled = true;
        button.textContent = "Keluar...";

        try {
            const response = await fetch("api/logout.php", {
                method: "POST",
                credentials: "same-origin"
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error("Logout gagal.");
            }

            window.location.replace("index.php");

        } catch (error) {
            alert(error.message);

            button.disabled = false;
            button.textContent = "⇥ Keluar";
        }
    }
);

// Mulai memuat data
loadDashboard();
