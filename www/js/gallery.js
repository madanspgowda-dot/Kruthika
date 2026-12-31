// =============================================
// KRUTHIKA'S WORLD - PHOTO GALLERY
// =============================================

const DB_NAME = "KruthikaPhotoDatabase";
const STORE_NAME = "photos";

let allGalleryPhotos = [];
let currentPhotoIndex = 0;
let currentFilter = "all";


// =============================================
// MANUAL PHOTOS
// =============================================

const photos = [
    {
        image: "photo1.jpg",
        caption: "Beautiful Memory 1"
    },
    {
        image: "photo2.jpg",
        caption: "Beautiful Memory 2"
    },
    {
        image: "photo3.jpg",
        caption: "Beautiful Memory 3"
    },
    {
        image: "photo4.jpg",
        caption: "Beautiful Memory 4"
    },
    {
        image: "photo5.jpg",
        caption: "Beautiful Memory 5"
    },
    {
        image: "photo6.jpg",
        caption: "Beautiful Memory 6"
    }
];


// =============================================
// LOCAL STORAGE
// =============================================

function getStoredData(key) {
    try {
        return JSON.parse(localStorage.getItem(key) || "[]");
    } catch (error) {
        return [];
    }
}

function saveStoredData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}


// =============================================
// DATABASE CONNECTION
// =============================================

function openPhotoDatabase() {

    return new Promise((resolve, reject) => {

        const request = indexedDB.open(DB_NAME, 1);

        request.onupgradeneeded = function(event) {

            const db = event.target.result;

            if (!db.objectStoreNames.contains(STORE_NAME)) {

                db.createObjectStore(STORE_NAME, {
                    keyPath: "id"
                });

            }
        };

        request.onsuccess = function(event) {
            resolve(event.target.result);
        };

        request.onerror = function() {
            reject(request.error);
        };

    });

}


// =============================================
// SAVE PHOTO
// =============================================

async function saveUploadedPhoto(photo) {

    const db = await openPhotoDatabase();

    return new Promise((resolve, reject) => {

        const transaction = db.transaction(
            STORE_NAME,
            "readwrite"
        );

        transaction.objectStore(STORE_NAME).put(photo);

        transaction.oncomplete = function() {
            db.close();
            resolve(true);
        };

        transaction.onerror = function() {
            db.close();
            reject(transaction.error);
        };

    });

}


// =============================================
// GET PHOTOS
// =============================================

async function getUploadedPhotos() {

    const db = await openPhotoDatabase();

    return new Promise((resolve, reject) => {

        const transaction = db.transaction(
            STORE_NAME,
            "readonly"
        );

        const request = transaction
            .objectStore(STORE_NAME)
            .getAll();

        request.onsuccess = function() {
            db.close();
            resolve(request.result || []);
        };

        request.onerror = function() {
            db.close();
            reject(request.error);
        };

    });

}


// =============================================
// DELETE PHOTO FROM DATABASE
// =============================================

async function deleteUploadedPhoto(id) {

    const db = await openPhotoDatabase();

    return new Promise((resolve, reject) => {

        const transaction = db.transaction(
            STORE_NAME,
            "readwrite"
        );

        transaction.objectStore(STORE_NAME).delete(id);

        transaction.oncomplete = function() {
            db.close();
            resolve(true);
        };

        transaction.onerror = function() {
            db.close();
            reject(transaction.error);
        };

    });

}


// =============================================
// RENDER GALLERY
// =============================================

async function renderGallery() {

    const content = document.getElementById("dashboardContent");

    if (!content) {
        console.error("Dashboard content not found");
        return;
    }

    content.innerHTML = `

        <div class="gallery-section">

            <div class="gallery-heading">
                <h1>📸 My Memories</h1>
                <p>Every picture tells a beautiful story.</p>
            </div>

            <div class="photo-upload-box">

                <h2>✨ Add New Memories</h2>

                <p>Select photos from your computer or phone.</p>

                <label for="photoInput" class="choose-photo-btn">
                    📁 Choose Photos
                </label>

                <input
                    type="file"
                    id="photoInput"
                    accept="image/*"
                    multiple
                    hidden
                >

                <p id="selectedPhotoCount">
                    No photos selected
                </p>

                <button
                    type="button"
                    id="uploadPhotoBtn"
                    class="upload-btn"
                >
                    ⬆ Upload Photos
                </button>

                <p id="uploadMessage"></p>

            </div>

            <div class="gallery-filters">

                <button class="filter-btn active"
                    data-filter="all">
                    All Photos
                </button>

                <button class="filter-btn"
                    data-filter="favourites">
                    ❤️ Favourites
                </button>

            </div>

            <div id="photoGallery" class="photo-grid">
                Loading photos...
            </div>

            <div id="photoModal" class="photo-modal"
                style="display:none;">

                <button class="close-modal"
                    id="closePhotoModal">✕</button>

                <button class="previous-photo"
                    id="previousPhotoBtn">❮</button>

                <div class="modal-content">

                    <img id="modalImage" src="" alt="Memory">

                    <h3 id="modalCaption"></h3>

                </div>

                <button class="next-photo"
                    id="nextPhotoBtn">❯</button>

            </div>

        </div>

    `;


    // Connect buttons to functions

    document.getElementById("photoInput")
        .addEventListener("change", handlePhotoSelection);

    document.getElementById("uploadPhotoBtn")
        .addEventListener("click", uploadKruthikaPhotos);

    document.getElementById("closePhotoModal")
        .addEventListener("click", closePhoto);

    document.getElementById("nextPhotoBtn")
        .addEventListener("click", nextPhoto);

    document.getElementById("previousPhotoBtn")
        .addEventListener("click", previousPhoto);

    document.querySelectorAll(".filter-btn").forEach(button => {

        button.addEventListener("click", function() {
            filterPhotos(this.dataset.filter);
        });

    });

    await displayPhotos();

}


// =============================================
// HANDLE PHOTO SELECTION
// =============================================

function handlePhotoSelection(event) {

    const count = document.getElementById("selectedPhotoCount");

    if (!count) return;

    const files = event.target.files;

    count.textContent = files.length === 0
        ? "No photos selected"
        : files.length + " photos selected";

}


// =============================================
// READ IMAGE FILE
// =============================================

function readFileAsDataURL(file) {

    return new Promise((resolve, reject) => {

        const reader = new FileReader();

        reader.onload = () => resolve(reader.result);

        reader.onerror = () => reject(reader.error);

        reader.readAsDataURL(file);

    });

}


// =============================================
// GET NEXT PHOTO NUMBER
// =============================================

async function getNextPhotoNumber() {

    const uploaded = await getUploadedPhotos();

    let highest = 0;

    uploaded.forEach(photo => {

        const match = (photo.name || "").match(/^Photo (\d+)$/i);

        if (match) {
            highest = Math.max(highest, Number(match[1]));
        }

    });

    return highest + 1;

}


// =============================================
// UPLOAD PHOTOS
// =============================================

async function uploadKruthikaPhotos() {

    const input = document.getElementById("photoInput");

    const message = document.getElementById("uploadMessage");

    // Prevent the null.files error

    if (!input) {
        console.error("Photo input element not found");
        return;
    }

    if (!message) {
        console.error("Upload message element not found");
        return;
    }

    const files = Array.from(input.files || []);

    if (files.length === 0) {

        message.textContent = "Please choose photos first.";

        return;

    }

    message.textContent = "Uploading photos...";

    try {

        let photoNumber = await getNextPhotoNumber();

        let uploadedCount = 0;

        for (const file of files) {

            if (!file.type.startsWith("image/")) {
                continue;
            }

            const imageData = await readFileAsDataURL(file);

            const photoName = "Photo " + photoNumber;

            const photo = {

                id: "uploaded-" +
                    Date.now() + "-" +
                    Math.random().toString(36).slice(2),

                name: photoName,

                caption: photoName,

                imageData: imageData,

                originalName: file.name,

                date: new Date().toISOString()

            };

            await saveUploadedPhoto(photo);

            uploadedCount++;

            photoNumber++;

        }

        message.textContent =
            "✅ " + uploadedCount + " photos uploaded successfully!";

        input.value = "";

        document.getElementById("selectedPhotoCount").textContent =
            "No photos selected";

        await displayPhotos();

    } catch (error) {

        console.error("Upload error:", error);

        message.textContent =
            "❌ Upload failed: " + error.message;

    }

}


// =============================================
// DISPLAY PHOTOS
// =============================================

async function displayPhotos() {

    const gallery = document.getElementById("photoGallery");

    if (!gallery) return;

    gallery.innerHTML = "";

    try {

        const deleted = getStoredData("kruthikaDeletedPhotos");

        const favourites = getStoredData("kruthikaFavourites");

        const savedCaptions = JSON.parse(
            localStorage.getItem("kruthikaPhotoCaptions") || "{}"
        );


        // Project photos

        const manualPhotos = photos

            .filter(photo => !deleted.includes(photo.image))

            .map(photo => ({

                ...photo,

                id: "manual-" + photo.image,

                uploaded: false,

                caption: savedCaptions[photo.image] || photo.caption,

                src: "assets/images/memories/" + photo.image

            }));


        // Browser-uploaded photos

        const uploadedPhotos = await getUploadedPhotos();

        const formattedUploaded = uploadedPhotos.map(photo => ({

            ...photo,

            uploaded: true,

            src: photo.imageData

        }));


        allGalleryPhotos = [
            ...manualPhotos,
            ...formattedUploaded
        ];


        // Apply filter

        let displayedPhotos = allGalleryPhotos;

        if (currentFilter === "favourites") {

            displayedPhotos = allGalleryPhotos.filter(photo =>
                favourites.includes(photo.id)
            );

        }


        if (displayedPhotos.length === 0) {

            gallery.innerHTML = `
                <div class="empty-gallery">
                    <h2>📷 No Photos Available</h2>
                    <p>Upload your beautiful memories!</p>
                </div>
            `;

            return;

        }


        // Create cards

        displayedPhotos.forEach(photo => {

            const card = document.createElement("div");

            card.className = "photo-card";


            const image = document.createElement("img");

            image.src = photo.src;

            image.alt = photo.caption;

            image.loading = "lazy";

            image.onclick = () => openPhoto(photo.id);

            image.onerror = function() {
                this.alt = "Image could not be loaded";
                this.style.display = "none";
            };


            const caption = document.createElement("h3");

            caption.textContent = photo.caption;


            const actions = document.createElement("div");

            actions.className = "photo-actions";


            const favouriteButton = document.createElement("button");

            favouriteButton.className = "favourite-btn";

            favouriteButton.textContent =
                favourites.includes(photo.id) ? "❤️" : "🤍";

            favouriteButton.onclick = () => toggleFavourite(photo.id);


            const viewButton = document.createElement("button");

            viewButton.className = "view-photo-btn";

            viewButton.textContent = "👁 View";

            viewButton.onclick = () => openPhoto(photo.id);


            const editButton = document.createElement("button");

            editButton.className = "edit-photo-btn";

            editButton.textContent = "✏️ Edit";

            editButton.onclick = () => editPhotoCaption(photo.id);


            const deleteButton = document.createElement("button");

            deleteButton.className = "delete-photo-btn";

            deleteButton.textContent = "🗑 Delete";

            deleteButton.onclick = () => deletePhoto(photo.id);


            actions.append(
                favouriteButton,
                viewButton,
                editButton,
                deleteButton
            );

            card.append(image, caption, actions);

            gallery.appendChild(card);

        });

    } catch (error) {

        console.error("Display error:", error);

        gallery.innerHTML = "<p>Unable to load photos.</p>";

    }

}


// =============================================
// EDIT CAPTION
// =============================================

async function editPhotoCaption(id) {

    const photo = allGalleryPhotos.find(item => item.id === id);

    if (!photo) return;

    const newCaption = prompt("Enter photo caption:", photo.caption);

    if (newCaption === null || !newCaption.trim()) return;

    if (photo.uploaded) {

        photo.caption = newCaption.trim();

        await saveUploadedPhoto(photo);

    } else {

        const captions = JSON.parse(
            localStorage.getItem("kruthikaPhotoCaptions") || "{}"
        );

        captions[photo.image] = newCaption.trim();

        localStorage.setItem(
            "kruthikaPhotoCaptions",
            JSON.stringify(captions)
        );

    }

    await displayPhotos();

}


// =============================================
// DELETE PHOTO
// =============================================

async function deletePhoto(id) {

    const photo = allGalleryPhotos.find(item => item.id === id);

    if (!photo) return;

    if (!confirm("Are you sure you want to delete this photo?")) {
        return;
    }

    try {

        if (photo.uploaded) {

            await deleteUploadedPhoto(photo.id);

        } else {

            const deleted = getStoredData("kruthikaDeletedPhotos");

            if (!deleted.includes(photo.image)) {
                deleted.push(photo.image);
            }

            saveStoredData("kruthikaDeletedPhotos", deleted);

        }

        const favourites = getStoredData("kruthikaFavourites")
            .filter(item => item !== id);

        saveStoredData("kruthikaFavourites", favourites);

        await displayPhotos();

    } catch (error) {

        console.error(error);

        alert("Unable to delete photo.");

    }

}


// =============================================
// FAVOURITES
// =============================================

function toggleFavourite(id) {

    let favourites = getStoredData("kruthikaFavourites");

    if (favourites.includes(id)) {

        favourites = favourites.filter(item => item !== id);

    } else {

        favourites.push(id);

    }

    saveStoredData("kruthikaFavourites", favourites);

    displayPhotos();

}


// =============================================
// FILTER
// =============================================

function filterPhotos(filter) {

    currentFilter = filter;

    document.querySelectorAll(".filter-btn").forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.filter === filter
        );

    });

    displayPhotos();

}


// =============================================
// OPEN PHOTO
// =============================================

function openPhoto(id) {

    currentPhotoIndex = allGalleryPhotos.findIndex(
        photo => photo.id === id
    );

    if (currentPhotoIndex < 0) return;

    document.getElementById("photoModal").style.display = "flex";

    updateModal();

}


// =============================================
// MODAL UPDATE
// =============================================

function updateModal() {

    const photo = allGalleryPhotos[currentPhotoIndex];

    if (!photo) return;

    document.getElementById("modalImage").src = photo.src;

    document.getElementById("modalCaption").textContent = photo.caption;

}


// =============================================
// NEXT PHOTO
// =============================================

function nextPhoto() {

    if (!allGalleryPhotos.length) return;

    currentPhotoIndex =
        (currentPhotoIndex + 1) % allGalleryPhotos.length;

    updateModal();

}


// =============================================
// PREVIOUS PHOTO
// =============================================

function previousPhoto() {

    if (!allGalleryPhotos.length) return;

    currentPhotoIndex =
        (currentPhotoIndex - 1 + allGalleryPhotos.length) %
        allGalleryPhotos.length;

    updateModal();

}


// =============================================
// CLOSE MODAL
// =============================================

function closePhoto() {

    const modal = document.getElementById("photoModal");

    if (modal) {
        modal.style.display = "none";
    }

}


// =============================================
// KEYBOARD CONTROLS
// =============================================

document.addEventListener("keydown", function(event) {

    const modal = document.getElementById("photoModal");

    if (!modal || modal.style.display === "none") return;

    if (event.key === "Escape") closePhoto();

    if (event.key === "ArrowRight") nextPhoto();

    if (event.key === "ArrowLeft") previousPhoto();

});