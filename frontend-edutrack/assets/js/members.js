const membersContainer = document.getElementById("membersContainer");
const memberSearch = document.getElementById("memberSearch");
const memberCount = document.getElementById("memberCount");

let members = [];

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

function getInitial(name) {
    const words = String(name || "M").trim().split(/\s+/);

    if (words.length === 1) {
        return words[0].substring(0, 1).toUpperCase();
    }

    return (
        words[0].substring(0, 1) +
        words[1].substring(0, 1)
    ).toUpperCase();
}

function renderMembers() {
    const keyword = memberSearch.value.trim().toLowerCase();

    const filtered = members.filter(member => {
        return [
            member.name,
            member.email,
            member.student_id,
            member.program_study
        ].some(value =>
            String(value || "").toLowerCase().includes(keyword)
        );
    });

    memberCount.textContent = filtered.length;

    if (filtered.length === 0) {
        membersContainer.innerHTML = `
            <div class="members-empty">
                Tidak ada anggota yang cocok dengan pencarian.
            </div>
        `;
        return;
    }

    membersContainer.innerHTML = `
        <div class="members-grid">

            ${filtered.map(member => `
                <article class="member-card">

                    <div class="member-card-top">

                        <div class="member-avatar">
                            ${escapeHTML(getInitial(member.name))}
                        </div>

                        <div>
                            <div class="member-name">
                                ${escapeHTML(member.name)}
                            </div>

                            <span class="member-role">
                                Mahasiswa
                            </span>
                        </div>

                    </div>

                    <div class="member-information">

                        <div>
                            <small>NOMOR INDUK MAHASISWA</small>
                            <strong>
                                ${escapeHTML(member.student_id || "-")}
                            </strong>
                        </div>

                        <div>
                            <small>EMAIL</small>
                            <strong>
                                ${escapeHTML(member.email || "-")}
                            </strong>
                        </div>

                        <div>
                            <small>PROGRAM STUDI</small>
                            <strong>
                                ${escapeHTML(member.program_study || "-")}
                            </strong>
                        </div>

                    </div>

                </article>
            `).join("")}

        </div>
    `;
}

async function loadMembers() {
    try {
        const response = await fetch("api/members.php", {
            method: "GET",
            credentials: "same-origin",
            cache: "no-store",
            headers: {
                "Accept": "application/json"
            }
        });

        if (response.status === 401) {
            window.location.replace("index.php");
            return;
        }

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(
                result.message || "Gagal memuat anggota."
            );
        }

        members = Array.isArray(result.data) ? result.data : [];

        renderMembers();

    } catch (error) {
        membersContainer.innerHTML = `
            <div class="members-empty">
                Gagal memuat anggota: ${escapeHTML(error.message)}
            </div>
        `;

        console.error(error);
    }
}

memberSearch.addEventListener("input", renderMembers);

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

loadMembers();