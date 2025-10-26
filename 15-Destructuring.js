// 15 - Destructuring (ES6)

// ARRAY DESTRUCTURING
console.log("--- Array Destructuring ---");

let numbers = [1, 2, 3, 4, 5];
let [first, second, third] = numbers;
console.log("first:", first);
console.log("second:", second);
console.log("third:", third);

// Skip elements
let [a, , c] = numbers;
console.log("a:", a, "c:", c);

// Rest operator
let [x, y, ...rest] = numbers;
console.log("x:", x, "y:", y, "rest:", rest);

// Default values
let [p, q, r = 0] = [1, 2];
console.log("p:", p, "q:", q, "r:", r);

// OBJECT DESTRUCTURING
console.log("\n--- Object Destructuring ---");

let person = {
    name: "Alice",
    age: 25,
    city: "New York"
};

let { name, age, city } = person;
console.log("name:", name);
console.log("age:", age);
console.log("city:", city);

// Rename variables
let { name: userName, age: userAge } = person;
console.log("userName:", userName);

// Default values
let { name: n, country = "USA" } = person;
console.log("country:", country);

// NESTED DESTRUCTURING
console.log("\n--- Nested Destructuring ---");

let employee = {
    id: 101,
    info: {
        name: "Bob",
        position: "Developer"
    },
    address: {
        city: "Boston",
        zip: "02101"
    }
};

let { info: { name: empName }, address: { city: empCity } } = employee;
console.log("empName:", empName);
console.log("empCity:", empCity);

// FUNCTION PARAMETERS
console.log("\n--- Function Parameters ---");

function displayUser({ name, age, city = "Unknown" }) {
    console.log(`${name}, ${age}, ${city}`);
}

displayUser(person);
displayUser({ name: "Charlie", age: 30 });

// SWAPPING VARIABLES
console.log("\n--- Swapping Variables ---");
let m = 10, n = 20;
console.log("Before:", m, n);
[m, n] = [n, m];
console.log("After:", m, n);
