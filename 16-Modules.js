// 16 - Modules (ES6)

/*
EXPORTING (in a separate file, e.g., math.js)

// Named exports
export const PI = 3.14159;
export function add(a, b) {
    return a + b;
}
export function subtract(a, b) {
    return a - b;
}

// Or export all at once
const PI = 3.14159;
function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
export { PI, add, subtract };

// Default export
export default function multiply(a, b) {
    return a * b;
}
*/

/*
IMPORTING

// Named imports
import { PI, add, subtract } from './math.js';
console.log(PI);
console.log(add(5, 3));

// Import with alias
import { add as sum } from './math.js';
console.log(sum(5, 3));

// Import all
import * as math from './math.js';
console.log(math.PI);
console.log(math.add(5, 3));

// Default import
import multiply from './math.js';
console.log(multiply(5, 3));

// Mixed import
import multiply, { PI, add } from './math.js';
*/

// EXAMPLE MODULE STRUCTURE
console.log("--- Module Example ---");

// utils.js
const utils = {
    capitalize: (str) => str.charAt(0).toUpperCase() + str.slice(1),
    reverse: (str) => str.split('').reverse().join(''),
    truncate: (str, length) => str.length > length ? str.slice(0, length) + '...' : str
};

// Simulating import
const { capitalize, reverse } = utils;
console.log(capitalize("hello"));
console.log(reverse("hello"));

console.log("\nNote: To use ES6 modules in Node.js:");
console.log("1. Add 'type': 'module' to package.json");
console.log("2. Or use .mjs file extension");
console.log("3. In browser, use <script type='module'>");
