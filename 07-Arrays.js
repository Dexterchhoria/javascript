// 07 - Arrays in JavaScript

// ARRAY CREATION
console.log("--- Array Creation ---");
let numbers = [1, 2, 3, 4, 5];
let fruits = ["Apple", "Banana", "Orange"];
let mixed = [1, "Hello", true, null, {name: "John"}];
let empty = [];

console.log("Numbers:", numbers);
console.log("Fruits:", fruits);

// ACCESSING ELEMENTS
console.log("\n--- Accessing Elements ---");
console.log("First element:", fruits[0]);
console.log("Last element:", fruits[fruits.length - 1]);

// ARRAY LENGTH
console.log("\n--- Array Length ---");
console.log("Length:", fruits.length);

// MODIFYING ELEMENTS
console.log("\n--- Modifying Elements ---");
fruits[1] = "Mango";
console.log("After modification:", fruits);

// ADDING ELEMENTS
console.log("\n--- Adding Elements ---");
fruits.push("Grape");        // Add to end
console.log("After push:", fruits);

fruits.unshift("Strawberry"); // Add to beginning
console.log("After unshift:", fruits);

// REMOVING ELEMENTS
console.log("\n--- Removing Elements ---");
let last = fruits.pop();      // Remove from end
console.log("Popped:", last);
console.log("After pop:", fruits);

let first = fruits.shift();   // Remove from beginning
console.log("Shifted:", first);
console.log("After shift:", fruits);

// ARRAY METHODS
console.log("\n--- Array Methods ---");

// slice - extract portion
let arr = [1, 2, 3, 4, 5];
let sliced = arr.slice(1, 4);
console.log("Sliced:", sliced);

// splice - add/remove elements
let spliced = arr.splice(2, 2, 10, 20);
console.log("Spliced:", spliced);
console.log("After splice:", arr);

// concat - merge arrays
let arr1 = [1, 2];
let arr2 = [3, 4];
let merged = arr1.concat(arr2);
console.log("Merged:", merged);

// join - array to string
let joined = fruits.join(", ");
console.log("Joined:", joined);

// SEARCHING
console.log("\n--- Searching ---");
let nums = [10, 20, 30, 40, 50];
console.log("indexOf(30):", nums.indexOf(30));
console.log("includes(40):", nums.includes(40));
console.log("find > 25:", nums.find(n => n > 25));
console.log("findIndex > 25:", nums.findIndex(n => n > 25));

// ITERATION METHODS
console.log("\n--- Iteration Methods ---");

// forEach
console.log("forEach:");
nums.forEach((num, index) => {
    console.log(`  ${index}: ${num}`);
});

// map - transform array
let doubled = nums.map(n => n * 2);
console.log("Doubled:", doubled);

// filter - filter elements
let filtered = nums.filter(n => n > 25);
console.log("Filtered (>25):", filtered);

// reduce - reduce to single value
let sum = nums.reduce((acc, n) => acc + n, 0);
console.log("Sum:", sum);

// SORTING
console.log("\n--- Sorting ---");
let unsorted = [5, 2, 8, 1, 9];
unsorted.sort((a, b) => a - b);  // Ascending
console.log("Sorted:", unsorted);

unsorted.sort((a, b) => b - a);  // Descending
console.log("Reversed:", unsorted);

// SPREAD OPERATOR
console.log("\n--- Spread Operator ---");
let arr3 = [1, 2, 3];
let arr4 = [...arr3, 4, 5];
console.log("Spread:", arr4);

// DESTRUCTURING
console.log("\n--- Destructuring ---");
let [a, b, c] = [10, 20, 30];
console.log("a:", a, "b:", b, "c:", c);
