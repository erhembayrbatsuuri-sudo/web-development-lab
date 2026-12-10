
// Lightbox элементүүд
const lightbox = document.getElementById("lightbox");
const bigImage = document.getElementById("bigImage");
const caption = document.getElementById("caption");

const closeBtn = document.getElementById("closeBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let currentIndex = 0;
let previousFocus = null;

// Индексийг зөв хүрээнд шилжүүлэх
function stepIndex(index, step, length) {
    return (index + step + length) % length;
}

// Зургийн тайлбар
function captionText(photo) {
    return photo.name + " - " + photo.place;
}

// Lightbox нээх
function openLightbox(id) {
    currentIndex = photos.findIndex(photo => photo.id === id);

    if (currentIndex === -1) {
        return;
    }

    previousFocus = document.activeElement;

    showLightboxPhoto();

    lightbox.showModal();

    closeBtn.focus();
}

// Зургийг харуулах
function showLightboxPhoto() {
    const photo = photos[currentIndex];

    bigImage.src = photo.image;
    bigImage.alt = photo.name;

    caption.textContent = captionText(photo);
}

// Өмнөх зураг
prevBtn.addEventListener("click", () => {
    currentIndex = stepIndex(currentIndex, -1, photos.length);
    showLightboxPhoto();
});

// Дараах зураг
nextBtn.addEventListener("click", () => {
    currentIndex = stepIndex(currentIndex, 1, photos.length);
    showLightboxPhoto();
});

// Хаах
function closeLightbox() {
    lightbox.close();

    if (previousFocus) {
        previousFocus.focus();
    }
}

closeBtn.addEventListener("click", closeLightbox);

// Escape товчоор хаах
lightbox.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeLightbox();
    }
});
