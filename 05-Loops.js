// 05 - Loops in JavaScript

// FOR LOOP
console.log("--- For Loop ---");
for (let i = 1; i <= 5; i++) {
    console.log(i);
}

// FOR LOOP - Counting down
console.log("\nCountdown:");
for (let i = 5; i >= 1; i--) {
    console.log(i);
}

// WHILE LOOP
console.log("\n--- While Loop ---");
let count = 1;
while (count <= 5) {
    console.log(count);
    count++;
}

// DO-WHILE LOOP
console.log("\n--- Do-While Loop ---");
let num = 1;
do {
    console.log(num);
    num++;
} while (num <= 5);

// FOR...OF LOOP (Arrays, Strings, etc.)
console.log("\n--- For...Of Loop ---");
let numbers = [10, 20, 30, 40, 50];
for (let num of numbers) {
    console.log(num);
}

// FOR...IN LOOP (Object properties)
console.log("\n--- For...In Loop ---");
let person = {
    name: "Alice",
    age: 25,
    city: "New York"
};
for (let key in person) {
    console.log(`${key}: ${person[key]}`);
}

// BREAK STATEMENT
console.log("\n--- Break Statement ---");
for (let i = 1; i <= 10; i++) {
    if (i === 6) {
        break;
    }
    console.log(i);
}

// CONTINUE STATEMENT
console.log("\n--- Continue Statement ---");
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        continue;  // Skip even numbers
    }
    console.log(i);
}

// NESTED LOOPS
console.log("\n--- Nested Loops ---");
for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 3; j++) {
        console.log(`(${i},${j})`);
    }
}

// FOREACH METHOD (Array method)
console.log("\n--- ForEach Method ---");
let fruits = ["Apple", "Banana", "Orange"];
fruits.forEach(function(fruit, index) {
    console.log(`${index}: ${fruit}`);
});

// FOREACH WITH ARROW FUNCTION
fruits.forEach((fruit, index) => {
    console.log(`${index}: ${fruit}`);
});
