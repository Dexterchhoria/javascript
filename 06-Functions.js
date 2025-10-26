// 06 - Functions in JavaScript

// FUNCTION DECLARATION
console.log("--- Function Declaration ---");
function greet() {
    console.log("Hello from function!");
}
greet();

// FUNCTION WITH PARAMETERS
function add(a, b) {
    return a + b;
}
console.log("5 + 3 =", add(5, 3));

// FUNCTION EXPRESSION
console.log("\n--- Function Expression ---");
const multiply = function(x, y) {
    return x * y;
};
console.log("4 * 6 =", multiply(4, 6));

// ARROW FUNCTIONS (ES6)
console.log("\n--- Arrow Functions ---");
const square = (x) => x * x;
console.log("Square of 5:", square(5));

const sum = (a, b) => a + b;
console.log("Sum:", sum(10, 20));

// Arrow function with multiple statements
const greetPerson = (name) => {
    const message = `Hello, ${name}!`;
    return message;
};
console.log(greetPerson("Alice"));

// DEFAULT PARAMETERS
console.log("\n--- Default Parameters ---");
function displayInfo(name, age = 18) {
    console.log(`Name: ${name}, Age: ${age}`);
}
displayInfo("Bob", 25);
displayInfo("Charlie");  // Uses default age

// REST PARAMETERS
console.log("\n--- Rest Parameters ---");
function sumAll(...numbers) {
    let total = 0;
    for (let num of numbers) {
        total += num;
    }
    return total;
}
console.log("Sum:", sumAll(1, 2, 3, 4, 5));

// HIGHER-ORDER FUNCTIONS
console.log("\n--- Higher-Order Functions ---");
function operate(a, b, operation) {
    return operation(a, b);
}

const result1 = operate(5, 3, (x, y) => x + y);
const result2 = operate(5, 3, (x, y) => x * y);
console.log("Add:", result1);
console.log("Multiply:", result2);

// CALLBACK FUNCTIONS
console.log("\n--- Callback Functions ---");
function processArray(arr, callback) {
    for (let item of arr) {
        callback(item);
    }
}

processArray([1, 2, 3], (num) => {
    console.log(num * 2);
});

// IMMEDIATELY INVOKED FUNCTION EXPRESSION (IIFE)
console.log("\n--- IIFE ---");
(function() {
    console.log("IIFE executed!");
})();

// CLOSURE
console.log("\n--- Closure ---");
function createCounter() {
    let count = 0;
    return function() {
        count++;
        return count;
    };
}

const counter = createCounter();
console.log(counter());  // 1
console.log(counter());  // 2
console.log(counter());  // 3

// RECURSIVE FUNCTION
console.log("\n--- Recursion ---");
function factorial(n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}
console.log("Factorial of 5:", factorial(5));
