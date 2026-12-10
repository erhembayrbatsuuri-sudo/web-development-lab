
console.log("Lab 12 test");

async function test() {

    console.log("1. sleep test");

    let start = Date.now();
    await sleep(1000);
    console.log(Date.now() - start >= 1000 ? "PASS" : "FAIL");


    console.log("2. withTimeout test");

    try {
        await withTimeout(sleep(3000), 1000);
        console.log("FAIL");
    } catch (error) {
        console.log(error.message === "Timeout" ? "PASS" : "FAIL");
    }


    console.log("3. checkOne test");

    let result = await checkOne("12345");
    console.log(result.status);


    console.log("4. checkMany test");

    let numbers = ["12345", "23456", "34567"];

    let results = await checkMany(numbers, 2);

    console.log(results);
}

test();
