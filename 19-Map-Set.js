// 19 - Map and Set (ES6)

// MAP
console.log("--- Map ---");

let map = new Map();

// Adding elements
map.set("name", "Alice");
map.set("age", 25);
map.set("city", "New York");
map.set(1, "Number key");
map.set(true, "Boolean key");

console.log("Map:", map);

// Getting elements
console.log("Name:", map.get("name"));
console.log("Age:", map.get("age"));

// Size
console.log("Size:", map.size);

// Checking keys
console.log("Has 'name':", map.has("name"));
console.log("Has 'country':", map.has("country"));

// Deleting elements
map.delete("city");
console.log("After delete:", map);

// Iterating Map
console.log("\n--- Iterating Map ---");

// Keys
console.log("Keys:");
for (let key of map.keys()) {
    console.log(key);
}

// Values
console.log("\nValues:");
for (let value of map.values()) {
    console.log(value);
}

// Entries
console.log("\nEntries:");
for (let [key, value] of map.entries()) {
    console.log(`${key}: ${value}`);
}

// forEach
console.log("\nforEach:");
map.forEach((value, key) => {
    console.log(`${key}: ${value}`);
});

// SET
console.log("\n--- Set ---");

let set = new Set();

// Adding elements
set.add(1);
set.add(2);
set.add(3);
set.add(2);  // Duplicate, won't be added

console.log("Set:", set);
console.log("Size:", set.size);

// Checking elements
console.log("Has 2:", set.has(2));
console.log("Has 5:", set.has(5));

// Deleting elements
set.delete(2);
console.log("After delete:", set);

// Iterating Set
console.log("\n--- Iterating Set ---");
for (let value of set) {
    console.log(value);
}

// SET FROM ARRAY
console.log("\n--- Set from Array ---");
let numbers = [1, 2, 3, 2, 4, 3, 5];
let uniqueNumbers = new Set(numbers);
console.log("Unique numbers:", uniqueNumbers);

// Convert back to array
let uniqueArray = [...uniqueNumbers];
console.log("Array:", uniqueArray);

// SET OPERATIONS
console.log("\n--- Set Operations ---");

let setA = new Set([1, 2, 3, 4]);
let setB = new Set([3, 4, 5, 6]);

// Union
let union = new Set([...setA, ...setB]);
console.log("Union:", union);

// Intersection
let intersection = new Set([...setA].filter(x => setB.has(x)));
console.log("Intersection:", intersection);

// Difference
let difference = new Set([...setA].filter(x => !setB.has(x)));
console.log("Difference:", difference);
