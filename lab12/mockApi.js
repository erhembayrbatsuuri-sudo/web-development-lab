
function mockCheck(number, signal) {
    return new Promise((resolve, reject) => {

        let time = Math.floor(Math.random() * 2000) + 1000;

        let timer = setTimeout(() => {

            if (number.length < 5) {
                reject(new Error("Invalid number"));
            }
            else {
                resolve({
                    number: number,
                    message: "Dugaar amjilttai shalgagdlaa",
                    winner: Math.random() > 0.5
                });
            }

        }, time);

        if (signal) {
            signal.addEventListener("abort", () => {
                clearTimeout(timer);

                let error = new Error("Aborted");
                error.name = "AbortError";

                reject(error);
            });
        }
    });
}
