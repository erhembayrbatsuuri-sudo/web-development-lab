
// HTML тусгай тэмдэгтүүдийг аюулгүй болгох
function escapeHtml(text) {
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// Хайлтыг бага зэрэг хүлээж ажиллуулах
function debounce(fn, delay) {
    let timer;

    return function (...args) {
        clearTimeout(timer);

        timer = setTimeout(() => {
            fn(...args);
        }, delay);
    };
}

// HTML элементүүд
const echoInput = document.getElementById("echoInput");
const echoBtn = document.getElementById("echoBtn");
const echoResult = document.getElementById("echoResult");

// Текстийг аюулгүй харуулах
function showText() {
    const text = echoInput.value;

    echoResult.textContent = escapeHtml(text);
}

// Товч дарахад ажиллана
echoBtn.addEventListener("click", showText);

// Бичих үед debounce ашиглана
const delayedShow = debounce(showText, 500);

echoInput.addEventListener("input", delayedShow);
