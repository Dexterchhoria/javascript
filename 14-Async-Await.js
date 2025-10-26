// 14 - Async/Await (ES2017)

// ASYNC FUNCTION
console.log("--- Async Function ---");

async function fetchData() {
    return "Data fetched!";
}

fetchData().then(data => console.log(data));

// AWAIT KEYWORD
async function getData() {
    console.log("Fetching data...");
    
    // Simulate API call
    let result = await new Promise((resolve) => {
        setTimeout(() => {
            resolve("Data received!");
        }, 1000);
    });
    
    console.log(result);
    return result;
}

getData();

// ERROR HANDLING WITH TRY-CATCH
console.log("\n--- Error Handling ---");

async function fetchWithError() {
    try {
        let response = await fetch("https://api.example.com/data");
        let data = await response.json();
        return data;
    } catch (error) {
        console.log("Error:", error.message);
    }
}

// MULTIPLE ASYNC OPERATIONS
async function multipleOperations() {
    console.log("\n--- Multiple Operations ---");
    
    let promise1 = new Promise(resolve => 
        setTimeout(() => resolve("First"), 1000)
    );
    let promise2 = new Promise(resolve => 
        setTimeout(() => resolve("Second"), 500)
    );
    
    // Sequential
    let result1 = await promise1;
    let result2 = await promise2;
    console.log("Sequential:", result1, result2);
    
    // Parallel
    let [res1, res2] = await Promise.all([promise1, promise2]);
    console.log("Parallel:", res1, res2);
}

multipleOperations();
