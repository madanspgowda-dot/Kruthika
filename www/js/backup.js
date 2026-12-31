
// ==================================================
// KRUTHIKA'S WORLD
// COMPLETE BACKUP & RESTORE SYSTEM
// Browser + Android Capacitor
// ==================================================

const KRUTHIKA_BACKUP_DB = "KruthikaPhotoDatabase";
const KRUTHIKA_BACKUP_STORE = "photos";

const BACKUP_KEYS = [
    "kruthikaTasks",
    "kruthikaGoals",
    "kruthikaHabits",
    "kruthikaLearning",
    "kruthikaMoney",
    "kruthikaJournal",
    "kruthikaFavourites",
    "kruthikaPhotoCaptions",
    "kruthikaDeletedPhotos"
];


// ==================================================
// RENDER BACKUP PAGE
// ==================================================

function renderBackup() {

    const content = document.getElementById("dashboardContent");

    content.innerHTML = `
        <div class="backup-container">

            <h1>🔐 Privacy & Backup</h1>

            <p>Keep your memories and personal information safe.</p>

            <div class="backup-card">

                <h2>📦 Download Complete Backup</h2>

                <p>
                    Download tasks, goals, habits, learning topics,
                    journal entries, expenses, favourites and gallery images.
                </p>

                <button onclick="downloadBackup()">
                    📥 Download My Backup
                </button>

                <p id="backupStatus"></p>

            </div>

            <div class="backup-card">

                <h2>♻️ Restore Backup</h2>

                <p>Select your previously downloaded JSON backup file.</p>

                <input
                    type="file"
                    id="backupFile"
                    accept=".json,application/json"
                >

                <button onclick="restoreBackup()">
                    ♻️ Restore My Data
                </button>

            </div>

            <div class="backup-card">

                <h2>🗑️ Clear Application Data</h2>

                <p>Delete saved application information and gallery photos.</p>

                <button
                    class="danger-button"
                    onclick="clearApplicationData()"
                >
                    🗑️ Clear My Data
                </button>

            </div>

            <p class="privacy-note">
                Your information is stored locally on your device.
                Download a backup regularly to keep your memories safe.
            </p>

        </div>
    `;
}


// ==================================================
// OPEN INDEXEDDB
// ==================================================

function openBackupDatabase() {

    return new Promise((resolve, reject) => {

        const request = indexedDB.open(
            KRUTHIKA_BACKUP_DB,
            1
        );

        request.onsuccess = () => {
            resolve(request.result);
        };

        request.onerror = () => {
            reject(request.error);
        };

    });

}


// ==================================================
// GET GALLERY PHOTOS
// ==================================================

async function getBackupGalleryPhotos() {

    const db = await openBackupDatabase();

    try {

        if (!db.objectStoreNames.contains(KRUTHIKA_BACKUP_STORE)) {
            return [];
        }

        return await new Promise((resolve, reject) => {

            const transaction = db.transaction(
                KRUTHIKA_BACKUP_STORE,
                "readonly"
            );

            const store = transaction.objectStore(
                KRUTHIKA_BACKUP_STORE
            );

            const request = store.getAll();

            request.onsuccess = () => {
                resolve(request.result || []);
            };

            request.onerror = () => {
                reject(request.error);
            };

        });

    } finally {
        db.close();
    }

}


// ==================================================
// RESTORE GALLERY PHOTOS
// ==================================================

async function restoreBackupGalleryPhotos(photos) {

    const db = await openBackupDatabase();

    try {

        if (!db.objectStoreNames.contains(KRUTHIKA_BACKUP_STORE)) {
            throw new Error("Gallery database is not initialized.");
        }

        await new Promise((resolve, reject) => {

            const transaction = db.transaction(
                KRUTHIKA_BACKUP_STORE,
                "readwrite"
            );

            const store = transaction.objectStore(
                KRUTHIKA_BACKUP_STORE
            );

            store.clear();

            photos.forEach(photo => {
                store.put(photo);
            });

            transaction.oncomplete = resolve;

            transaction.onerror = () => {
                reject(transaction.error);
            };

            transaction.onabort = () => {
                reject(transaction.error);
            };

        });

    } finally {
        db.close();
    }

}


// ==================================================
// CREATE BACKUP DATA
// ==================================================

async function createBackupData() {

    const backupData = {

        application: "Kruthika's World",

        version: 2,

        backupDate: new Date().toISOString(),

        localStorage: {},

        galleryPhotos: []

    };

    BACKUP_KEYS.forEach(key => {

        const value = localStorage.getItem(key);

        if (value !== null) {

            try {
                backupData.localStorage[key] = JSON.parse(value);
            } catch {
                backupData.localStorage[key] = value;
            }

        }

    });

    backupData.galleryPhotos = await getBackupGalleryPhotos();

    return backupData;

}


// ==================================================
// DOWNLOAD BACKUP
// ==================================================
async function downloadBackup() {

    const status = document.getElementById("backupStatus");

    try {

        if (status) {
            status.textContent = "Preparing your backup...";
        }

        const backupData = await createBackupData();

        const jsonData = JSON.stringify(backupData, null, 4);

        const date = new Date().toISOString().slice(0, 10);

        const fileName = `KruthikaWorld_Backup_${date}.json`;

        const capacitor = window.Capacitor;

        // ==========================================
        // ANDROID
        // ==========================================

        if (capacitor && capacitor.isNativePlatform()) {

            const filesystem = capacitor.Plugins?.Filesystem;

            if (!filesystem) {
                throw new Error("Filesystem plugin is not available.");
            }

            if (status) {
                status.textContent = "Creating new backup...";
            }

            // STEP 1: Save new backup first

            const result = await filesystem.writeFile({

                path: fileName,

                data: jsonData,

                directory: "DOCUMENTS",

                encoding: "utf8",

                recursive: true

            });

            console.log("New backup saved:", result.uri);

            // STEP 2: Delete older Kruthika backup files

            try {

                const files = await filesystem.readdir({

                    path: "",

                    directory: "DOCUMENTS"

                });

                for (const file of files.files) {

                    const oldFileName = file.name;

                    if (
                        oldFileName.startsWith("KruthikaWorld_Backup_") &&
                        oldFileName.endsWith(".json") &&
                        oldFileName !== fileName
                    ) {

                        try {

                            await filesystem.deleteFile({

                                path: oldFileName,

                                directory: "DOCUMENTS"

                            });

                            console.log("Old backup deleted:", oldFileName);

                        } catch (deleteError) {

                            console.warn(
                                "Could not delete old backup:",
                                oldFileName,
                                deleteError
                            );

                        }

                    }

                }

            } catch (cleanupError) {

                console.warn(
                    "Old backup cleanup failed:",
                    cleanupError
                );

            }

            if (status) {
                status.textContent = "Latest backup saved successfully!";
            }

            alert(
                "🌸 Backup completed successfully!\n\n" +
                "File: " + fileName +
                "\n\nYour latest backup is saved in Documents."
            );

        }

        // ==========================================
        // WEB BROWSER
        // ==========================================

        else {

            const blob = new Blob(
                [jsonData],
                { type: "application/json" }
            );

            const url = URL.createObjectURL(blob);

            const link = document.createElement("a");

            link.href = url;

            link.download = fileName;

            document.body.appendChild(link);

            link.click();

            link.remove();

            setTimeout(() => {
                URL.revokeObjectURL(url);
            }, 5000);

            if (status) {
                status.textContent = "Backup downloaded successfully!";
            }

        }

    } catch (error) {

        console.error("Backup Error:", error);

        if (status) {
            status.textContent = "Backup failed: " + error.message;
        }

        alert(
            "Unable to create backup.\n\n" + error.message
        );

    }

}
// ==================================================
// VALIDATE BACKUP FILE
// ==================================================

function validateBackup(data) {

    if (
        !data ||
        typeof data !== "object" ||
        Array.isArray(data)
    ) {
        throw new Error("Invalid backup file.");
    }

    const storageData = data.localStorage || data;

    if (
        !storageData ||
        typeof storageData !== "object" ||
        Array.isArray(storageData)
    ) {
        throw new Error("Invalid application data.");
    }

    BACKUP_KEYS.forEach(key => {

        if (Object.prototype.hasOwnProperty.call(storageData, key)) {

            const value = storageData[key];

            if (key === "kruthikaPhotoCaptions") {

                if (
                    !value ||
                    typeof value !== "object" ||
                    Array.isArray(value)
                ) {
                    throw new Error("Invalid photo caption data.");
                }

            } else if (!Array.isArray(value)) {

                throw new Error("Invalid backup section: " + key);

            }

        }

    });

    const galleryPhotos = data.galleryPhotos || [];

    if (!Array.isArray(galleryPhotos)) {
        throw new Error("Invalid gallery backup.");
    }

    galleryPhotos.forEach(photo => {

        if (
            !photo ||
            typeof photo !== "object" ||
            !photo.id ||
            typeof photo.imageData !== "string" ||
            !photo.imageData.startsWith("data:image/")
        ) {
            throw new Error("Invalid gallery image found in backup.");
        }

    });

    return {
        storageData,
        galleryPhotos
    };

}


// ==================================================
// RESTORE BACKUP
// ==================================================

async function restoreBackup() {

    const fileInput = document.getElementById("backupFile");

    const file = fileInput?.files?.[0];

    if (!file) {
        alert("Please select a backup JSON file.");
        return;
    }

    try {

        const fileText = await file.text();

        const data = JSON.parse(fileText);

        const validated = validateBackup(data);

        const storageData = validated.storageData;

        const galleryPhotos = validated.galleryPhotos;

        const confirmation = confirm(

            "Restore Kruthika's World?\n\n" +

            "Gallery images: " + galleryPhotos.length +

            "\n\nExisting gallery images will be replaced.\n\n" +

            "Continue?"

        );

        if (!confirmation) {
            return;
        }

        if (data.galleryPhotos !== undefined) {

            await restoreBackupGalleryPhotos(galleryPhotos);

        }

        BACKUP_KEYS.forEach(key => {

            if (
                Object.prototype.hasOwnProperty.call(storageData, key)
            ) {

                localStorage.setItem(
                    key,
                    JSON.stringify(storageData[key])
                );

            }

        });

        alert(
            "🎉 Backup Restored Successfully!\n\n" +
            "Gallery Images Restored: " + galleryPhotos.length +
            "\n\nYour memories are back!"
        );

        location.reload();

    } catch (error) {

        console.error("Restore Error:", error);

        alert(
            "Unable to restore backup.\n\n" + error.message
        );

    }

}


// ==================================================
// CLEAR APPLICATION DATA
// ==================================================

async function clearApplicationData() {

    const confirmation = confirm(

        "⚠️ WARNING!\n\n" +

        "This will delete:\n\n" +

        "• Tasks\n" +
        "• Goals\n" +
        "• Habits\n" +
        "• Learning Topics\n" +
        "• Expenses\n" +
        "• Journal Entries\n" +
        "• Favourites\n" +
        "• Gallery Captions\n" +
        "• Uploaded Gallery Images\n\n" +

        "Download a backup before continuing.\n\n" +

        "Are you sure?"

    );

    if (!confirmation) {
        return;
    }

    try {

        BACKUP_KEYS.forEach(key => {
            localStorage.removeItem(key);
        });

        const db = await openBackupDatabase();

        try {

            if (db.objectStoreNames.contains(KRUTHIKA_BACKUP_STORE)) {

                await new Promise((resolve, reject) => {

                    const transaction = db.transaction(
                        KRUTHIKA_BACKUP_STORE,
                        "readwrite"
                    );

                    transaction.objectStore(
                        KRUTHIKA_BACKUP_STORE
                    ).clear();

                    transaction.oncomplete = resolve;

                    transaction.onerror = () => {
                        reject(transaction.error);
                    };

                });

            }

        } finally {
            db.close();
        }

        alert(
            "Application data and gallery images cleared successfully."
        );

        location.reload();

    } catch (error) {

        console.error("Clear Data Error:", error);

        alert(
            "Unable to clear application data.\n\n" +
            error.message
        );

    }

}
