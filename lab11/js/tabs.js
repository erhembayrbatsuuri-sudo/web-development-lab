
// Индексийг зөв хүрээнд оруулах
function wrapIndex(index, length) {
    return (index + length) % length;
}

// Keyboard-ийн товчоор tab солих
function tabIndexFromKey(key, currentIndex, length) {
    if (key === "ArrowRight") {
        return wrapIndex(currentIndex + 1, length);
    }

    if (key === "ArrowLeft") {
        return wrapIndex(currentIndex - 1, length);
    }

    if (key === "Home") {
        return 0;
    }

    if (key === "End") {
        return length - 1;
    }

    return currentIndex;
}

// Tab-аар зураг шүүх
function filterByTab(photos, tab) {
    if (tab === "all") {
        return photos;
    }

    if (tab === "city") {
        return photos.filter(photo => photo.place === "Улаанбаатар");
    }

    if (tab === "nature") {
        return photos.filter(photo => photo.place !== "Улаанбаатар");
    }

    return photos;
}

// Tab товчнууд
const tabButtons = document.querySelectorAll(".tab");

tabButtons.forEach((button, index) => {

    button.addEventListener("click", () => {

        tabButtons.forEach(tab => {
            tab.classList.remove("active");
        });

        button.classList.add("active");

        const selectedTab = button.dataset.tab;

        const result = filterByTab(photos, selectedTab);

        renderPhotos(result);
    });

    // Keyboard ашиглан tab солих
    button.addEventListener("keydown", event => {

        const currentIndex = [...tabButtons].indexOf(button);

        const nextIndex = tabIndexFromKey(
            event.key,
            currentIndex,
            tabButtons.length
        );

        if (nextIndex !== currentIndex) {
            event.preventDefault();

            tabButtons[nextIndex].focus();
            tabButtons[nextIndex].click();
        }
    });
});
