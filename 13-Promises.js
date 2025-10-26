// 13 - Promises (ES6)

// CREATING A PROMISE
console.log("--- Creating Promise ---");

let promise = new Promise((resolve, reject) => {
    let success = true;
    
    setTimeout(() => {
        if (success) {
            resolve("Operation successful!");
        } else {
            reject("Operation failed!");
        }
    }, 1000);
});

// CONSUMING PROMISE
promise
    .then(result => {
        console.log(result);
    })
    .catch(error => {
        console.log(error);
    })
    .finally(() => {
        console.log("Promise completed");
    });

// PROMISE CHAINING
console.log("\n--- Promise Chaining ---");

function step1() {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Step 1 complete");
            resolve(1);
        }, 500);
    });
}

function step2(value) {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Step 2 complete");
            resolve(value + 1);
        }, 500);
    });
}

step1()
    .then(result => step2(result))
    .then(result => {
        console.log("Final result:", result);
    });

// PROMISE.ALL
console.log("\n--- Promise.all ---");

let p1 = Promise.resolve(1);
let p2 = Promise.resolve(2);
let p3 = Promise.resolve(3);

Promise.all([p1, p2, p3])
    .then(results => {
        console.log("All results:", results);
    });

// PROMISE.RACE
console.log("\n--- Promise.race ---");

let fast = new Promise(resolve => 
    setTimeout(() => resolve("Fast"), 100)
);
let slow = new Promise(resolve => 
    setTimeout(() => resolve("Slow"), 500)
);

Promise.race([fast, slow])
    .then(result => {
        console.log("Winner:", result);
    });
