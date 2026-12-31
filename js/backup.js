function renderBackup() {

    const content = document.getElementById("dashboardContent");

    content.innerHTML = `
        <div class="backup-container">

            <h1>🔐 Privacy & Backup</h1>

            <p>
                Keep your memories and personal information safe.
            </p>

            <div class="backup-card">

                <h2>📦 Download Backup</h2>

                <p>
                    Download your saved tasks, goals, habits,
                    learning topics, journal entries and expenses.
                </p>

                <button onclick="downloadBackup()">
                    Download My Backup
                </button>

            </div>

            <div class="backup-card">

                <h2>♻️ Restore Backup</h2>

                <p>Select a previously downloaded JSON backup.</p>

                <input
                    type="file"
                    id="backupFile"
                    accept=".json,application/json"
                >

                <button onclick="restoreBackup()">
                    Restore My Data
                </button>

            </div>

            <div class="backup-card">

                <h2>🗑️ Clear Application Data</h2>

                <p>
                    Delete saved application information from this browser.
                </p>

                <button
                    class="danger-button"
                    onclick="clearApplicationData()"
                >
                    Clear My Data
                </button>

            </div>

            <p class="privacy-note">
                Your information is stored locally in this browser.
                This backup is not a cloud backup.
            </p>

        </div>
    `;
}

function downloadBackup() {

    const backupData = {};

    const keys = [
        "kruthikaTasks",
        "kruthikaGoals",
        "kruthikaHabits",
        "kruthikaLearning",
        "kruthikaMoney",
        "kruthikaJournal",
        "kruthikaFavourites"
    ];

    keys.forEach(key => {

        const value = localStorage.getItem(key);

        backupData[key] = value
            ? JSON.parse(value)
            : [];

    });

    const file = new Blob(
        [JSON.stringify(backupData, null, 4)],
        { type: "application/json" }
    );

    const link = document.createElement("a");

    link.href = URL.createObjectURL(file);

    link.download = "KruthikaWorld_Backup.json";

    link.click();

    URL.revokeObjectURL(link.href);

    alert("Backup downloaded successfully! 🌸");

}

async function restoreBackup() {

    const fileInput = document.getElementById("backupFile");

    const file = fileInput.files[0];

    if (!file) {
        alert("Please select a backup file!");
        return;
    }

    try {

        const text = await file.text();

        const data = JSON.parse(text);

        const keys = [
            "kruthikaTasks",
            "kruthikaGoals",
            "kruthikaHabits",
            "kruthikaLearning",
            "kruthikaMoney",
            "kruthikaJournal",
            "kruthikaFavourites"
        ];

        if (!data || typeof data !== "object" || Array.isArray(data)) {
            throw new Error("Invalid backup format");
        }

        for (const key of keys) {

            if (Object.prototype.hasOwnProperty.call(data, key)) {

                if (!Array.isArray(data[key])) {
                    throw new Error("Invalid data in backup");
                }

            }

        }

        if (!confirm("Restoring will replace the matching saved sections. Continue?")) {
            return;
        }

        keys.forEach(key => {

            if (Object.prototype.hasOwnProperty.call(data, key)) {

                localStorage.setItem(
                    key,
                    JSON.stringify(data[key])
                );

            }

        });

        alert("Backup restored successfully! 🎉");

        location.reload();

    } catch (error) {

        alert("Unable to restore backup. Please select a valid backup file.");

        console.error(error);

    }

}

function clearApplicationData() {

    const confirmation = confirm(
        "Are you sure? This will permanently delete saved application data from this browser."
    );

    if (!confirmation) return;

    const keys = [
        "kruthikaTasks",
        "kruthikaGoals",
        "kruthikaHabits",
        "kruthikaLearning",
        "kruthikaMoney",
        "kruthikaJournal",
        "kruthikaFavourites"
    ];

    keys.forEach(key => {
        localStorage.removeItem(key);
    });

    alert("Application data cleared.");

    location.reload();

}