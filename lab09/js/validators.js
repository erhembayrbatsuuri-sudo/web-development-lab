
function validateName(value) {
    value = value.trim();

    if (value.length < 2 || value.length > 50)
        return false;

    if (/\d/.test(value))
        return false;

    return true;
}

function validateEmail(value) {
    if (value.includes(" "))
        return false;

    let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return pattern.test(value);
}

function validatePassword(value) {
    if (value.length < 8)
        return false;

    if (/\s/.test(value))
        return false;

    if (!/[a-zA-Zа-яА-ЯөүӨҮёЁ]/.test(value))
        return false;

    if (!/[0-9]/.test(value))
        return false;

    return true;
}

function validateMessage(value) {
    value = value.trim();

    return value.length >= 10 && value.length <= 500;
}

// Form-той холбох
document.getElementById("feedbackForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let message = document.getElementById("message").value;

    let result = document.getElementById("result");

    if (!validateName(name)) {
        result.innerHTML = "Нэр буруу байна!";
    }
    else if (!validateEmail(email)) {
        result.innerHTML = "Email буруу байна!";
    }
    else if (!validatePassword(password)) {
        result.innerHTML = "Нууц үг буруу байна!";
    }
    else if (!validateMessage(message)) {
        result.innerHTML = "Санал хүсэлт 10-500 тэмдэгт байх ёстой!";
    }
    else {
        result.innerHTML = "Амжилттай илгээгдлээ!";
    }

});
