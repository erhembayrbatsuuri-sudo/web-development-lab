
// Зураг үүсгэх функц
function makePicture(emoji, title, color) {
    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="600" height="400">
            <rect width="100%" height="100%" fill="${color}"/>
            <text x="50%" y="45%" font-size="100"
                text-anchor="middle">${emoji}</text>
            <text x="50%" y="75%" font-size="32"
                text-anchor="middle" fill="white">${title}</text>
        </svg>
    `;

    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

// Зургийн мэдээлэл
const photos = [
    {
        id: 1,
        name: "Улаанбаатар",
        place: "Улаанбаатар",
        likes: 0,
        image: makePicture("🏙️", "Улаанбаатар", "#3976a8")
    },
    {
        id: 2,
        name: "Хөвсгөл нуур",
        place: "Хөвсгөл",
        likes: 0,
        image: makePicture("🏞️", "Хөвсгөл нуур", "#368b83")
    },
    {
        id: 3,
        name: "Тэрэлж",
        place: "Тэрэлж",
        likes: 0,
        image: makePicture("⛰️", "Тэрэлж", "#648b52")
    }
];

let currentPhotos = [...photos];

// Зурагнуудыг дэлгэцэнд харуулах
function renderPhotos(list = currentPhotos) {
    const photoList = document.getElementById("photoList");

    photoList.innerHTML = "";

    list.forEach(photo => {
        const card = document.createElement("div");
        card.className = "card";

        const img = document.createElement("img");
        img.src = photo.image;
        img.alt = photo.name;
        img.className = "photo";

        img.addEventListener("click", () => {
            openLightbox(photo.id);
        });

        const name = document.createElement("h3");
        name.textContent = photo.name;

        const like = document.createElement("button");
        like.textContent = `❤️ ${photo.likes}`;

        like.addEventListener("click", () => {
            photo.likes++;
            renderPhotos(currentPhotos);
        });

        card.appendChild(img);
        card.appendChild(name);
        card.appendChild(like);

        photoList.appendChild(card);
    });
}

// Хайлт
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase();

    currentPhotos = photos.filter(photo =>
        photo.name.toLowerCase().includes(value) ||
        photo.place.toLowerCase().includes(value)
    );

    renderPhotos(currentPhotos);
});

// Эхний удаа харуулах
renderPhotos();
