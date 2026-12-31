const photoDBName = "KruthikaPhotoDatabase";
const photoStoreName = "photos";

function openPhotoDatabase() {

    return new Promise((resolve, reject) => {

        const request = indexedDB.open(photoDBName, 1);

        request.onupgradeneeded = function (event) {

            const db = event.target.result;

            if (!db.objectStoreNames.contains(photoStoreName)) {

                db.createObjectStore(photoStoreName, {
                    keyPath: "id"
                });

            }
        };

        request.onsuccess = function () {
            resolve(request.result);
        };

        request.onerror = function () {
            reject(request.error);
        };

    });
}

async function saveUploadedPhoto(photo) {

    const db = await openPhotoDatabase();

    return new Promise((resolve, reject) => {

        const transaction = db.transaction(
            photoStoreName,
            "readwrite"
        );

        transaction.objectStore(photoStoreName).put(photo);

        transaction.oncomplete = () => {
            db.close();
            resolve();
        };

        transaction.onerror = () => {
            db.close();
            reject(transaction.error);
        };

    });
}

async function getUploadedPhotos() {

    const db = await openPhotoDatabase();

    return new Promise((resolve, reject) => {

        const transaction = db.transaction(
            photoStoreName,
            "readonly"
        );

        const request = transaction
            .objectStore(photoStoreName)
            .getAll();

        request.onsuccess = () => {
            db.close();
            resolve(request.result);
        };

        request.onerror = () => {
            db.close();
            reject(request.error);
        };

    });
}

async function deleteUploadedPhoto(id) {

    const db = await openPhotoDatabase();

    return new Promise((resolve, reject) => {

        const transaction = db.transaction(
            photoStoreName,
            "readwrite"
        );

        transaction.objectStore(photoStoreName).delete(id);

        transaction.oncomplete = () => {
            db.close();
            resolve();
        };

        transaction.onerror = () => {
            db.close();
            reject(transaction.error);
        };

    });
}

async function uploadKruthikaPhotos() {

    const fileInput = document.getElementById("photoUpload");
    const captionInput = document.getElementById("photoCaption");

    const files = Array.from(fileInput.files);

    if (files.length === 0) {
        alert("Please select JPEG photographs!");
        return;
    }

    try {

        for (const file of files) {

            const validType = [
                "image/jpeg",
                "image/jpg"
            ].includes(file.type);

            if (!validType) {
                alert(file.name + " is not a JPEG image.");
                continue;
            }

            const imageData = await new Promise((resolve, reject) => {

                const reader = new FileReader();

                reader.onload = () => resolve(reader.result);
                reader.onerror = () => reject(reader.error);

                reader.readAsDataURL(file);

            });

            await saveUploadedPhoto({

                id: Date.now() + Math.random(),

                image: imageData,

                caption: captionInput.value.trim() ||
                    "Beautiful Memory 🌸",

                uploaded: true,

                date: new Date().toLocaleDateString()

            });

        }

        alert("Your photographs have been saved! 🌸");

        fileInput.value = "";
        captionInput.value = "";

        renderGallery();

    } catch (error) {

        console.error(error);

        alert("Unable to save photographs. Please try again.");

    }
}