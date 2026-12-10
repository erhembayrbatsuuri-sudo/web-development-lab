
// 1. clamp
const clamp = (n, min, max) => {
    return Math.min(Math.max(n, min), max);
};

// 2. average
const average = (...nums) => {
    if (nums.length == 0) return 0;

    let sum = 0;

    nums.forEach(num => {
        sum += num;
    });

    return sum / nums.length;
};

// 3. greet
const greet = (name = "Зочин") => {
    return "Сайн байна уу, " + name;
};

// 4. makeCounter
const makeCounter = (start = 0) => {
    let count = start;

    return () => {
        count++;
        return count;
    };
};

// 5. applyN
const applyN = (fn, n, x) => {
    for (let i = 0; i < n; i++) {
        x = fn(x);
    }

    return x;
};

// 6. compose
const compose = (f, g) => {
    return (x) => f(g(x));
};

// Шалгах
console.log(clamp(15, 1, 10));
console.log(average(10, 20, 30));
console.log(greet());
console.log(greet("Эрхэмбаяр"));

let counter = makeCounter(0);
console.log(counter());
console.log(counter());

console.log(applyN(x => x * 2, 3, 2));

let result = compose(x => x + 2, x => x * 3);
console.log(result(5));
