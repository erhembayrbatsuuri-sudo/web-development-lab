
// Алдаа 1: Нийлбэр буруу
function sumBug(a, b) {
    return a - b;
}

// Зассан
function sumFixed(a, b) {
    return a + b;
}

// Алдаа 2: Массивын сүүлийн элементийг авахдаа буруу индекс
function lastBug(arr) {
    return arr[arr.length];
}

// Зассан
function lastFixed(arr) {
    return arr[arr.length - 1];
}

// Алдаа 3: Тоог шалгахдаа буруу нөхцөл
function isEvenBug(n) {
    return n % 2 == 1;
}

// Зассан
function isEvenFixed(n) {
    return n % 2 == 0;
}

// Тест
console.log("Алдаа 1:", sumFixed(5, 3));
console.log("Алдаа 2:", lastFixed([10, 20, 30]));
console.log("Алдаа 3:", isEvenFixed(4));
