
class Album {
    #photos = [];

    constructor(photos = []) {
        this.#photos = structuredClone(photos);
    }

    // Зургийн тоо
    get size() {
        return this.#photos.length;
    }

    // Зургийн жагсаалт авах
    get photos() {
        return structuredClone(this.#photos);
    }

    // ID-аар зураг хайх
    find(id) {
        let photo = this.#photos.find(p => p.id === id);

        return photo ? structuredClone(photo) : null;
    }

    // Шинэ зураг нэмэх
    add(photo) {
        let newPhoto = { ...photo };

        if (newPhoto.id === undefined) {
            let maxId = 0;

            this.#photos.forEach(p => {
                if (p.id > maxId) {
                    maxId = p.id;
                }
            });

            newPhoto.id = maxId + 1;
        }

        if (newPhoto.likes === undefined) {
            newPhoto.likes = 0;
        }

        if (newPhoto.tags === undefined) {
            newPhoto.tags = [];
        }

        this.#photos.push(newPhoto);

        return structuredClone(newPhoto);
    }

    // Зураг устгах
    remove(id) {
        let length = this.#photos.length;

        this.#photos = this.#photos.filter(p => p.id !== id);

        return length !== this.#photos.length;
    }

    // Like нэмэх
    like(id) {
        let photo = this.#photos.find(p => p.id === id);

        if (photo) {
            photo.likes++;
            return true;
        }

        return false;
    }

    // JSON болгох
    toJSON() {
        return JSON.stringify(this.#photos);
    }

    // JSON-оос Album үүсгэх
    static from(json) {
        return new Album(JSON.parse(json));
    }
}
