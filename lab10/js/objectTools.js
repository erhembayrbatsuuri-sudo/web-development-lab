
// 1. Объект хуулбарлах
const copyPhoto = (photo) => {
    return { ...photo };
};

// 2. Зургийн нэр солих
const renamePhoto = (photo, newName) => {
    return {
        ...photo,
        name: newName
    };
};

// 3. Like нэмэх
const addLike = (photo) => {
    return {
        ...photo,
        likes: photo.likes + 1
    };
};

// 4. Зургийн мэдээлэл салгах
const getPhotoInfo = ({ id, name, place }) => {
    return { id, name, place };
};

// 5. Объектын нэг талбарыг хасах
const removePhotoField = (photo, field) => {
    const { [field]: removed, ...result } = photo;
    return result;
};

// 6. Хоёр объект нэгтгэх
const mergePhoto = (photo1, photo2) => {
    return {
        ...photo1,
        ...photo2
    };
};

// 7. Зурагт tag нэмэх
const addTag = (photo, newTag) => {
    return {
        ...photo,
        tags: [...(photo.tags || []), newTag]
    };
};

// 8. Бусад мэдээллийг салгах
const getOtherInfo = ({ id, name, ...other }) => {
    return other;
};
