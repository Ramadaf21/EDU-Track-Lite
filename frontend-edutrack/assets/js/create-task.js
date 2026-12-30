const createTaskForm = document.getElementById("createTaskForm");
const courseSelect = document.getElementById("courseId");
const taskFileInput = document.getElementById("taskFile");
const selectedFile = document.getElementById("selectedFile");
const formMessage = document.getElementById("formMessage");
const saveTaskButton = document.getElementById("saveTaskButton");

// Tampilkan pesan
function showFormMessage(message, type = "error") {
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
    formMessage.hidden = false;
}

// Muat daftar mata kuliah dari MongoDB
async function loadCourses() {
    try {
        const response = await fetch("api/courses.php", {
            credentials: "same-origin",
            cache: "no-store"
        });

        if (response.status === 401) {
            window.location.replace("index.php");
            return;
        }

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message || "Gagal mengambil mata kuliah.");
        }

        courseSelect.innerHTML = `
            <option value="">Pilih Mata Kuliah</option>
        `;

        if (!Array.isArray(result.data) || result.data.length === 0) {
            courseSelect.innerHTML = `
                <option value="">Belum ada mata kuliah</option>
            `;
            throw new Error("Belum ada data mata kuliah di database.");
        }

        result.data.forEach(course => {
            const option = document.createElement("option");

            option.value = course.id;
            option.textContent = course.label;

            courseSelect.appendChild(option);
        });

    } catch (error) {
        courseSelect.innerHTML = `
            <option value="">Gagal memuat mata kuliah</option>
        `;

        showFormMessage(error.message);
    }
}

// Tampilkan file terpilih
taskFileInput.addEventListener("change", () => {
    const file = taskFileInput.files[0];

    if (!file) {
        selectedFile.textContent = "";
        return;
    }

    const sizeMB = (file.size / (1024 * 1024)).toFixed(2);

    selectedFile.textContent =
        `File terpilih: ${file.name} (${sizeMB} MB)`;
});

// Tampilan pilihan prioritas
document.querySelectorAll(".priority-option input").forEach(input => {
    input.addEventListener("change", () => {
        document.querySelectorAll(".priority-option").forEach(option => {
            option.classList.remove("selected");
        });

        input.closest(".priority-option").classList.add("selected");
    });
});

// Membuat tugas
createTaskForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    formMessage.hidden = true;

    const title = document.getElementById("title").value.trim();
    const courseId = courseSelect.value;
    const description = document.getElementById("description").value.trim();
    const deadline = document.getElementById("deadline").value;

    const priority = document.querySelector(
        'input[name="priority"]:checked'
    )?.value || "medium";

    if (!title || !courseId) {
        showFormMessage("Judul dan mata kuliah wajib diisi.");
        return;
    }

    const data = {
        task_type: "individual",
        title,
        description,
        course_id: courseId,
        priority,
        deadline: deadline || null
    };

    saveTaskButton.disabled = true;
    saveTaskButton.textContent = "Menyimpan...";

    try {
        // LANGKAH 1: Simpan data tugas
        const response = await fetch("api/tasks.php", {
            method: "POST",
            credentials: "same-origin",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.status === 401) {
            window.location.replace("index.php");
            return;
        }

        if (!response.ok || !result.success) {
            throw new Error(result.message || "Tugas gagal dibuat.");
        }

        const taskId = result.task_id;

        // LANGKAH 2: Upload lampiran jika dipilih
        const file = taskFileInput.files[0];

        if (file) {
            const formData = new FormData();

            formData.append("task_id", taskId);
            formData.append("file", file);

            const uploadResponse = await fetch(
                "api/upload_task_file.php",
                {
                    method: "POST",
                    credentials: "same-origin",
                    body: formData
                }
            );

            const uploadResult = await uploadResponse.json();

            if (!uploadResponse.ok || !uploadResult.success) {
                showFormMessage(
                    "Tugas berhasil dibuat, tetapi lampiran gagal diunggah: " +
                    (uploadResult.message || "Kesalahan upload."),
                    "error"
                );

                saveTaskButton.disabled = false;
                saveTaskButton.textContent = "Simpan Tugas";

                return;
            }
        }

        showFormMessage("Tugas berhasil dibuat!", "success");

        setTimeout(() => {
            window.location.href = "tasks_page.php";
        }, 1000);

    } catch (error) {
        showFormMessage(error.message);

        saveTaskButton.disabled = false;
        saveTaskButton.textContent = "Simpan Tugas";
    }
});

// Logout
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

// Mulai memuat data mata kuliah
loadCourses();