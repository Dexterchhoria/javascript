// 02 - Variables and Data Types

// VARIABLE DECLARATIONS
// var - function scoped (old way)
var oldWay = "Don't use var";

// let - block scoped (modern)
let age = 25;
let price = 19.99;

// const - block scoped, immutable reference
const PI = 3.14159;
const MAX_SIZE = 100;

// PRIMITIVE DATA TYPES
console.log("--- Primitive Types ---");

// Number (no separate int/float)
let integer = 42;
let decimal = 3.14;
let negative = -10;
let scientific = 2.5e6;
console.log("Number:", integer, decimal);

// String
let name = "John Doe";
let greeting = 'Hello';
let template = `Hello ${name}`;
console.log("String:", name);

// Boolean
let isActive = true;
let isComplete = false;
console.log("Boolean:", isActive);

// Undefined
let notDefined;
console.log("Undefined:", notDefined);

// Null
let empty = null;
console.log("Null:", empty);

// Symbol (ES6)
let sym = Symbol("unique");
console.log("Symbol:", sym);

// BigInt (ES2020)
let bigNumber = 9007199254740991n;
console.log("BigInt:", bigNumber);

// REFERENCE TYPES
console.log("\n--- Reference Types ---");

// Object
let person = {
    name: "Alice",
    age: 30
};
console.log("Object:", person);

// Array
let numbers = [1, 2, 3, 4, 5];
console.log("Array:", numbers);

// Function
let greet = function() {
    return "Hello";
};
console.log("Function:", greet());

// TYPE CHECKING
console.log("\n--- Type Checking ---");
console.log("typeof 42:", typeof 42);
console.log("typeof 'hello':", typeof "hello");
console.log("typeof true:", typeof true);
console.log("typeof undefined:", typeof undefined);
console.log("typeof null:", typeof null);  // Returns "object" (quirk)
console.log("typeof []:", typeof []);
console.log("typeof {}:", typeof {});

// TYPE CONVERSION
console.log("\n--- Type Conversion ---");
let str = "123";
let num = Number(str);
console.log("String to Number:", num, typeof num);

let numToStr = String(456);
console.log("Number to String:", numToStr, typeof numToStr);

let boolValue = Boolean(1);
console.log("Number to Boolean:", boolValue);
