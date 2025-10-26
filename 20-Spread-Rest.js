// 20 - Spread and Rest Operators (ES6)

// SPREAD OPERATOR WITH ARRAYS
console.log("--- Spread with Arrays ---");

let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];

// Combine arrays
let combined = [...arr1, ...arr2];
console.log("Combined:", combined);

// Copy array
let copy = [...arr1];
console.log("Copy:", copy);

// Add elements
let extended = [0, ...arr1, 4, 5];
console.log("Extended:", extended);

// SPREAD WITH OBJECTS
console.log("\n--- Spread with Objects ---");

let person = {
    name: "Alice",
    age: 25
};

let address = {
    city: "New York",
    country: "USA"
};

// Merge objects
let user = { ...person, ...address };
console.log("Merged:", user);

// Copy object
let personCopy = { ...person };
console.log("Copy:", personCopy);

// Override properties
let updated = { ...person, age: 26, email: "alice@example.com" };
console.log("Updated:", updated);

// SPREAD IN FUNCTION CALLS
console.log("\n--- Spread in Functions ---");

function sum(a, b, c) {
    return a + b + c;
}

let numbers = [1, 2, 3];
console.log("Sum:", sum(...numbers));

// Math functions
let nums = [5, 2, 8, 1, 9];
console.log("Max:", Math.max(...nums));
console.log("Min:", Math.min(...nums));

// REST PARAMETERS
console.log("\n--- Rest Parameters ---");

function sumAll(...numbers) {
    return numbers.reduce((acc, n) => acc + n, 0);
}

console.log("Sum of 1,2,3:", sumAll(1, 2, 3));
console.log("Sum of 1,2,3,4,5:", sumAll(1, 2, 3, 4, 5));

// REST WITH OTHER PARAMETERS
function greet(greeting, ...names) {
    return `${greeting} ${names.join(", ")}!`;
}

console.log(greet("Hello", "Alice", "Bob", "Charlie"));

// REST IN DESTRUCTURING
console.log("\n--- Rest in Destructuring ---");

let [first, second, ...rest] = [1, 2, 3, 4, 5];
console.log("first:", first);
console.log("second:", second);
console.log("rest:", rest);

let { name, ...otherProps } = { name: "Bob", age: 30, city: "Boston" };
console.log("name:", name);
console.log("otherProps:", otherProps);
