
// 1. Зургийн нэрээр хайх
const searchPhotos = (photos, text) => {
    return photos.filter(photo =>
        photo.name.toLowerCase().includes(text.toLowerCase())
    );
};

// 2. Газраар шүүх
const filterByPlace = (photos, place) => {
    return photos.filter(photo =>
        photo.place === place
    );
};

// 3. Like ихтэй зураг олох
const popularPhotos = (photos) => {
    return photos.filter(photo =>
        photo.likes >= 3
    );
};

// 4. Огноогоор эрэмбэлэх
const sortByDate = (photos) => {
    return [...photos].sort((a, b) =>
        new Date(b.date) - new Date(a.date)
    );
};

// 5. Like-аар эрэмбэлэх
const sortByLikes = (photos) => {
    return [...photos].sort((a, b) =>
        b.likes - a.likes
    );
};

// 6. Зургийн нэрс авах
const getPhotoNames = (photos) => {
    return photos.map(photo => photo.name);
};

// 7. Нийт Like тоолох
const totalLikes = (photos) => {
    return photos.reduce((sum, photo) =>
        sum + photo.likes, 0
    );
};

// 8. Давхардалгүй газар авах
const getPlaces = (photos) => {
    return [...new Set(
        photos.map(photo => photo.place)
    )];
};
