// 12 - Arrow Functions (ES6)

// BASIC ARROW FUNCTION
console.log("--- Basic Arrow Function ---");

// Traditional function
function add(a, b) {
    return a + b;
}

// Arrow function
const addArrow = (a, b) => {
    return a + b;
};

// Concise arrow function
const addConcise = (a, b) => a + b;

console.log("add(5, 3):", add(5, 3));
console.log("addArrow(5, 3):", addArrow(5, 3));
console.log("addConcise(5, 3):", addConcise(5, 3));

// SINGLE PARAMETER
console.log("\n--- Single Parameter ---");
const square = x => x * x;
const double = x => x * 2;

console.log("square(5):", square(5));
console.log("double(5):", double(5));

// NO PARAMETERS
console.log("\n--- No Parameters ---");
const greet = () => console.log("Hello!");
greet();

// ARROW FUNCTIONS WITH ARRAYS
console.log("\n--- With Arrays ---");
let numbers = [1, 2, 3, 4, 5];

// map
let doubled = numbers.map(n => n * 2);
console.log("Doubled:", doubled);

// filter
let evens = numbers.filter(n => n % 2 === 0);
console.log("Evens:", evens);

// reduce
let sum = numbers.reduce((acc, n) => acc + n, 0);
console.log("Sum:", sum);

// THIS BINDING
console.log("\n--- This Binding ---");

// Traditional function - 'this' is dynamic
function Person(name) {
    this.name = name;
    this.sayHello = function() {
        console.log(`Hello, I'm ${this.name}`);
    };
}

// Arrow function - 'this' is lexical
const PersonArrow = (name) => {
    return {
        name: name,
        sayHello: () => {
            console.log(`Hello, I'm ${name}`);
        }
    };
};

let person = new Person("Alice");
person.sayHello();
