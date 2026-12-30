const tasksContainer = document.getElementById("tasksContainer");
const searchInput = document.getElementById("searchInput");

const filterButtons = document.querySelectorAll(".filter-button");

let allTasks = [];
let activeFilter = "all";

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

function getId(value) {
    if (value && typeof value === "object" && value.$oid) {
        return value.$oid;
    }

    return String(value ?? "");
}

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

function statusLabel(status) {
    return {
        todo: "Belum Mulai",
        in_progress: "Sedang Dikerjakan",
        done: "Selesai"
    }[status] || "Status lainnya";
}

function priorityLabel(priority) {
    return {
        high: "Tinggi",
        medium: "Sedang",
        low: "Rendah"
    }[priority] || "Normal";
}

function updateCounts(tasks) {
    const todo = tasks.filter(t => t.status === "todo").length;
    const progress = tasks.filter(t => t.status === "in_progress").length;
    const done = tasks.filter(t => t.status === "done").length;

    document.getElementById("taskTotal").textContent = tasks.length;
    document.getElementById("countAll").textContent = tasks.length;
    document.getElementById("countTodo").textContent = todo;
    document.getElementById("countProgress").textContent = progress;
    document.getElementById("countDone").textContent = done;
}

function renderCard(task) {
    const id = getId(task._id);

    return `
        <article class="task-card">

            <div class="task-card-top">
                <div>
                    <div class="task-category">
                        TUGAS INDIVIDU
                    </div>

                    <h3 class="task-title">
                        ${escapeHTML(task.title)}
                    </h3>
                </div>

                <span class="status-badge status-${escapeHTML(task.status)}">
                    ${escapeHTML(statusLabel(task.status))}
                </span>
            </div>

            <p class="task-description">
                ${escapeHTML(task.description || "Tidak ada deskripsi.")}
            </p>

            <div class="task-meta">
                <span>◷ ${escapeHTML(formatDate(task.deadline))}</span>

                <span class="priority-label priority-${escapeHTML(task.priority)}">
                    Prioritas: ${escapeHTML(priorityLabel(task.priority))}
                </span>
            </div>

            <a
                class="task-open"
                href="task_detail_page.php?id=${encodeURIComponent(id)}"
            >
                Lihat Detail Tugas →
            </a>

        </article>
    `;
}

function renderTasks() {
    const keyword = searchInput.value.trim().toLowerCase();

    let filtered = [...allTasks];

    if (activeFilter !== "all") {
        filtered = filtered.filter(task => task.status === activeFilter);
    }

    if (keyword) {
        filtered = filtered.filter(task => {
            const title = String(task.title ?? "").toLowerCase();
            const description = String(task.description ?? "").toLowerCase();

            return title.includes(keyword) ||
                description.includes(keyword);
        });
    }

    if (filtered.length === 0) {
        tasksContainer.innerHTML = `
            <div class="empty-state">
                <strong>Tidak ada tugas ditemukan.</strong>
                <p>Coba gunakan filter lain atau tambahkan tugas baru.</p>
            </div>
        `;
        return;
    }

    tasksContainer.innerHTML = filtered.map(renderCard).join("");
}

async function loadTasks() {
    try {
        const response = await fetch("api/tasks.php", {
            credentials: "same-origin",
            cache: "no-store"
        });

        if (response.status === 401) {
            window.location.replace("index.php");
            return;
        }

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message || "Gagal memuat tugas.");
        }

        allTasks = result.data.filter(
            task => task.task_type === "individual"
        );

        updateCounts(allTasks);
        renderTasks();

    } catch (error) {
        tasksContainer.innerHTML = `
            <div class="empty-state">
                <strong>Gagal memuat tugas.</strong>
                <p>${escapeHTML(error.message)}</p>
            </div>
        `;
    }
}

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(item => item.classList.remove("active"));

        button.classList.add("active");
        activeFilter = button.dataset.filter;

        renderTasks();
    });
});

searchInput.addEventListener("input", renderTasks);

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

loadTasks();