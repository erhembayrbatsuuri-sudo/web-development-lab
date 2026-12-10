
// Зургийн эхний мэдээлэл
let album = new Album([
    {
        id: 1,
        name: "Улаанбаатар",
        place: "Улаанбаатар",
        date: "2026-12-01",
        likes: 2,
        tags: []
    },
    {
        id: 2,
        name: "Хөвсгөл нуур",
        place: "Хөвсгөл",
        date: "2026-12-02",
        likes: 5,
        tags: []
    },
    {
        id: 3,
        name: "Тэрэлж",
        place: "Төв",
        date: "2026-12-03",
        likes: 1,
        tags: []
    }
]);

// Одоогийн жагсаалт авах
function currentList() {
    let text = document.getElementById("search").value;
    let place = document.getElementById("placeFilter").value;

    let photos = album.photos;

    if (text.trim() !== "") {
        photos = photos.filter(photo =>
            photo.name.toLowerCase().includes(text.toLowerCase())
        );
    }

    if (place !== "") {
        photos = photos.filter(photo =>
            photo.place === place
        );
    }

    return photos;
}

// Зураг харуулах
function makeCard(photo) {
    let div = document.createElement("div");

    div.className = "photo";

    div.innerHTML = `
        <h3>${photo.name}</h3>
        <p>Газар: ${photo.place}</p>
        <p>Огноо: ${photo.date}</p>
        <p>Like: ${photo.likes}</p>
        <button class="likeBtn" data-id="${photo.id}">
            Like
        </button>
    `;

    return div;
}

// Зургийн жагсаалт харуулах
function renderCards() {
    let list = document.getElementById("photoList");

    list.innerHTML = "";

    let photos = currentList();

    photos.forEach(photo => {
        list.appendChild(makeCard(photo));
    });
}

// Like товчны listener
document.getElementById("photoList").addEventListener("click", function(event) {

    if (event.target.classList.contains("likeBtn")) {

        let id = Number(event.target.dataset.id);

        album.like(id);

        renderCards();
    }

});

// Хайлтын listener
document.getElementById("search").addEventListener("input", function() {
    renderCards();
});

// Газрын шүүлтүүр
document.getElementById("placeFilter").addEventListener("change", function() {
    renderCards();
});

// Газрын сонголт шинэчлэх
function updatePlaces() {
    let select = document.getElementById("placeFilter");

    let oldValue = select.value;

    select.innerHTML = '<option value="">Бүх газар</option>';

    let places = [...new Set(album.photos.map(photo => photo.place))];

    places.forEach(place => {
        let option = document.createElement("option");

        option.value = place;
        option.textContent = place;

        select.appendChild(option);
    });

    select.value = oldValue;
}

// Шинэ зураг нэмэх
document.getElementById("addBtn").addEventListener("click", function() {

    let name = document.getElementById("photoName").value.trim();
    let place = document.getElementById("photoPlace").value.trim();
    let date = document.getElementById("photoDate").value;

    let message = document.getElementById("message");

    if (name.length < 2 || name.length > 50 || /\d/.test(name)) {
        message.textContent = "Зургийн нэр буруу байна!";
        return;
    }

    if (place === "" || date === "") {
        message.textContent = "Бүх мэдээллийг оруулна уу!";
        return;
    }

    album.add({
        name: name,
        place: place,
        date: date
    });

    document.getElementById("photoName").value = "";
    document.getElementById("photoPlace").value = "";
    document.getElementById("photoDate").value = "";

    message.textContent = "Зураг амжилттай нэмэгдлээ!";

    updatePlaces();
    renderCards();

});

// Эхлүүлэх
updatePlaces();
renderCards();
