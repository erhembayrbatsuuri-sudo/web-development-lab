
function sleep(ms) {
    return new Promise(resolve => {
        setTimeout(resolve, ms);
    });
}

function withTimeout(promise, ms) {
    return new Promise((resolve, reject) => {

        let timer = setTimeout(() => {
            reject(new Error("Timeout"));
        }, ms);

        promise.then(result => {
            clearTimeout(timer);
            resolve(result);
        }).catch(error => {
            clearTimeout(timer);
            reject(error);
        });
    });
}

async function retry(fn, count) {
    let i = 0;

    while (i < count) {
        try {
            return await fn();
        } catch (error) {
            i++;
        }
    }

    throw new Error("Failed");
}


// Нэг дугаар шалгах
async function checkOne(number, signal) {
    try {
        if (!number || number.trim() === "") {
            return {
                status: "invalid",
                message: "Dugaar hooson baina"
            };
        }

        let result = await withTimeout(
            mockCheck(number, signal),
            3000
        );

        return {
            status: "success",
            data: result
        };

    } catch (error) {

        if (error.name === "AbortError") {
            return {
                status: "aborted"
            };
        }

        if (error.message === "Timeout") {
            return {
                status: "timeout"
            };
        }

        return {
            status: "error",
            message: error.message
        };
    }
}


// Олон дугаарыг хязгаартай шалгах
async function mapLimit(array, limit, callback) {
    let results = [];
    let index = 0;

    async function worker() {
        while (index < array.length) {
            let current = index;
            index++;

            results[current] = await callback(array[current]);
        }
    }

    let workers = [];

    for (let i = 0; i < limit; i++) {
        workers.push(worker());
    }

    await Promise.all(workers);

    return results;
}


// Олон дугаар шалгах
async function checkMany(numbers, limit) {
    return await mapLimit(numbers, limit, async function(number) {
        return await checkOne(number);
    });
}


// HTML хэсэг
let form = document.getElementById("checkForm");
let input = document.getElementById("number");
let result = document.getElementById("result");
let checkButton = document.getElementById("checkButton");
let cancelButton = document.getElementById("cancelButton");

let controller = null;

function setBusy(busy) {
    checkButton.disabled = busy;
    cancelButton.disabled = !busy;
}

function showResult(data) {
    result.textContent = "";

    if (data.status === "success") {
        result.textContent =
            "Dugaar: " + data.data.number +
            "\n" + data.data.message +
            "\nYalsan esehiin medeelel: " +
            (data.data.winner ? "Tiim" : "Ugui");
    }
    else {
        result.textContent = "Tuluv: " + data.status;
    }
}


// Шалгах товч
form.addEventListener("submit", async function(event) {
    event.preventDefault();

    controller = new AbortController();

    setBusy(true);

    let number = input.value;

    result.textContent = "Shalgaj baina...";

    let data = await checkOne(number, controller.signal);

    showResult(data);

    setBusy(false);

    controller = null;
});


// Цуцлах товч
cancelButton.addEventListener("click", function() {
    if (controller) {
        controller.abort();
    }
});


// 5 дугаарын хугацаа хэмжих
async function measureTime() {
    let numbers = [
        "12345",
        "23456",
        "34567",
        "45678",
        "56789"
    ];

    let start;
    let end;

    // Дараалан шалгах
    start = Date.now();

    for (let number of numbers) {
        await checkOne(number);
    }

    end = Date.now();

    console.log("Daraalan: " + (end - start) + " ms");


    // 3-аар шалгах
    start = Date.now();

    await checkMany(numbers, 3);

    end = Date.now();

    console.log("3-aar: " + (end - start) + " ms");


    // Бүгдийг зэрэг шалгах
    start = Date.now();

    await checkMany(numbers, 5);

    end = Date.now();

    console.log("Zereg: " + (end - start) + " ms");
}
