
// =============================================
// KRUTHIKA'S WORLD
// PRIVACY & COMPLETE BACKUP SYSTEM
// Includes Gallery Images
// =============================================

const KRUTHIKA_BACKUP_DB = "KruthikaPhotoDatabase";
const KRUTHIKA_BACKUP_STORE = "photos";


// =============================================
// APPLICATION STORAGE KEYS
// =============================================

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


// =============================================
// RENDER BACKUP PAGE
// =============================================

function renderBackup() {

    const content = document.getElementById("dashboardContent");

    content.innerHTML = `

        <div class="backup-container">

            <h1>🔐 Privacy & Backup</h1>

            <p>
                Keep your memories and personal information safe.
            </p>


            <!-- DOWNLOAD BACKUP -->

            <div class="backup-card">

                <h2>📦 Download Complete Backup</h2>

                <p>
                    Download all your tasks, goals, habits,
                    learning topics, journal entries, expenses,
                    favourites and uploaded gallery images.
                </p>

                <button onclick="downloadBackup()">
                    📥 Download My Backup
                </button>

                <p id="backupStatus"></p>

            </div>


            <!-- RESTORE BACKUP -->

            <div class="backup-card">

                <h2>♻️ Restore Backup</h2>

                <p>
                    Select your previously downloaded backup file.
                    Your gallery images will also be restored.
                </p>

                <input
                    type="file"
                    id="backupFile"
                    accept=".json,application/json"
                >

                <button onclick="restoreBackup()">
                    ♻️ Restore My Data
                </button>

            </div>


            <!-- CLEAR DATA -->

            <div class="backup-card">

                <h2>🗑️ Clear Application Data</h2>

                <p>
                    Delete saved application information
                    and uploaded gallery photos from this browser.
                </p>

                <button
                    class="danger-button"
                    onclick="clearApplicationData()"
                >
                    🗑️ Clear My Data
                </button>

            </div>


            <p class="privacy-note">

                Your information and uploaded images are stored
                locally in this browser.

                Download a backup regularly to keep your
                memories safe.

            </p>

        </div>

    `;
}


// =============================================
// OPEN EXISTING PHOTO DATABASE
// =============================================

function openBackupDatabase() {

    return new Promise((resolve, reject) => {

        const request = indexedDB.open(
            KRUTHIKA_BACKUP_DB,
            1
        );

        request.onsuccess = function(event) {

            resolve(event.target.result);

        };

        request.onerror = function() {

            reject(request.error);

        };

    });

}


// =============================================
// GET ALL UPLOADED GALLERY IMAGES
// =============================================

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

            request.onsuccess = function() {

                resolve(request.result || []);

            };

            request.onerror = function() {

                reject(request.error);

            };

        });

    } finally {

        db.close();

    }

}


// =============================================
// RESTORE GALLERY IMAGES TO INDEXEDDB
// =============================================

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

            // Remove old uploaded photos

            store.clear();

            // Restore backed-up photos

            photos.forEach(photo => {

                store.put(photo);

            });

            transaction.oncomplete = function() {

                resolve(true);

            };

            transaction.onerror = function() {

                reject(transaction.error);

            };

            transaction.onabort = function() {

                reject(transaction.error);

            };

        });

    } finally {

        db.close();

    }

}


// =============================================
// DOWNLOAD COMPLETE BACKUP
// =============================================

async function downloadBackup() {

    const status = document.getElementById("backupStatus");

    try {

        if (status) {

            status.textContent = "Preparing your complete backup...";

        }

        const backupData = {

            application: "Kruthika's World",

            version: 2,

            backupDate: new Date().toISOString(),

            localStorage: {},

            galleryPhotos: []

        };


        // -------------------------------------
        // BACKUP LOCAL STORAGE
        // -------------------------------------

        BACKUP_KEYS.forEach(key => {

            const value = localStorage.getItem(key);

            if (value !== null) {

                try {

                    backupData.localStorage[key] =
                        JSON.parse(value);

                } catch (error) {

                    throw new Error(
                        "Unable to read application data: " + key
                    );

                }

            }

        });


        // -------------------------------------
        // BACKUP ACTUAL GALLERY IMAGES
        // -------------------------------------

        backupData.galleryPhotos =
            await getBackupGalleryPhotos();


        // -------------------------------------
        // CREATE JSON BACKUP FILE
        // -------------------------------------

        const jsonData = JSON.stringify(
            backupData,
            null,
            4
        );

        const blob = new Blob(
            [jsonData],
            {
                type: "application/json"
            }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;

        const date = new Date()
            .toISOString()
            .slice(0, 10);

        link.download =
            "KruthikaWorld_Complete_Backup_" +
            date +
            ".json";

        document.body.appendChild(link);

        link.click();

        link.remove();

        setTimeout(() => {

            URL.revokeObjectURL(url);

        }, 2000);


        // -------------------------------------
        // SUCCESS MESSAGE
        // -------------------------------------

        const totalPhotos =
            backupData.galleryPhotos.length;

        if (status) {

            status.textContent =
                "✅ Backup completed! " +
                totalPhotos +
                " gallery photos included.";

        }

        alert(

            "🌸 Complete Backup Downloaded Successfully!\n\n" +

            "Gallery Images: " +
            totalPhotos +

            "\n\nYour application data and uploaded images " +
            "are included in the backup."

        );


    } catch (error) {

        console.error("Backup Error:", error);

        if (status) {

            status.textContent =
                "❌ Backup failed: " + error.message;

        }

        alert(
            "Unable to create backup.\n\n" +
            error.message
        );

    }

}


// =============================================
// VALIDATE BACKUP DATA
// =============================================

function validateBackup(data) {

    if (
        !data ||
        typeof data !== "object" ||
        Array.isArray(data)
    ) {

        throw new Error("Invalid backup file.");

    }


    // Support both new and older backup formats

    const storageData = data.localStorage || data;

    if (
        typeof storageData !== "object" ||
        Array.isArray(storageData)
    ) {

        throw new Error("Invalid application data.");

    }


    BACKUP_KEYS.forEach(key => {

        if (
            Object.prototype.hasOwnProperty.call(
                storageData,
                key
            )
        ) {

            const value = storageData[key];

            if (key === "kruthikaPhotoCaptions") {

                if (
                    !value ||
                    typeof value !== "object" ||
                    Array.isArray(value)
                ) {

                    throw new Error(
                        "Invalid photo caption data."
                    );

                }

            } else if (!Array.isArray(value)) {

                throw new Error(
                    "Invalid backup section: " + key
                );

            }

        }

    });


    // Validate gallery image list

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

            throw new Error(
                "Invalid gallery image found in backup."
            );

        }

    });

    return {

        storageData,

        galleryPhotos

    };

}


// =============================================
// RESTORE COMPLETE BACKUP
// =============================================

async function restoreBackup() {

    const fileInput = document.getElementById("backupFile");

    const file = fileInput?.files?.[0];

    if (!file) {

        alert("Please select a backup file!");

        return;

    }


    try {

        // Read backup file

        const text = await file.text();

        const data = JSON.parse(text);


        // Validate backup

        const validated = validateBackup(data);

        const storageData = validated.storageData;

        const galleryPhotos = validated.galleryPhotos;


        // Confirmation

        const confirmation = confirm(

            "🌸 Restore Kruthika's World?\n\n" +

            "Gallery images: " +
            galleryPhotos.length +

            "\n\nExisting uploaded gallery images " +
            "will be replaced.\n\n" +

            "Continue?"

        );

        if (!confirmation) {

            return;

        }


        // -------------------------------------
        // RESTORE GALLERY IMAGES
        // -------------------------------------

        if (data.galleryPhotos !== undefined) {

            await restoreBackupGalleryPhotos(
                galleryPhotos
            );

        }


        // -------------------------------------
        // RESTORE APPLICATION DATA
        // -------------------------------------

        BACKUP_KEYS.forEach(key => {

            if (
                Object.prototype.hasOwnProperty.call(
                    storageData,
                    key
                )
            ) {

                localStorage.setItem(
                    key,
                    JSON.stringify(storageData[key])
                );

            }

        });


        // -------------------------------------
        // SUCCESS
        // -------------------------------------

        alert(

            "🎉 Backup Restored Successfully!\n\n" +

            "Gallery Images Restored: " +
            galleryPhotos.length +

            "\n\nYour memories are back!"

        );


        location.reload();


    } catch (error) {

        console.error("Restore Error:", error);

        alert(

            "❌ Unable to restore backup.\n\n" +

            error.message

        );

    }

}


// =============================================
// CLEAR APPLICATION DATA
// =============================================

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

        // Remove localStorage information

        BACKUP_KEYS.forEach(key => {

            localStorage.removeItem(key);

        });


        // Clear uploaded gallery images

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
            "Application data and uploaded gallery images cleared successfully."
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
