// 18 - JSON (JavaScript Object Notation)

// OBJECT TO JSON
console.log("--- Object to JSON ---");

let person = {
    name: "Alice",
    age: 25,
    city: "New York",
    hobbies: ["reading", "coding", "gaming"]
};

let jsonString = JSON.stringify(person);
console.log("JSON String:", jsonString);
console.log("Type:", typeof jsonString);

// JSON with formatting
let formatted = JSON.stringify(person, null, 2);
console.log("\nFormatted JSON:");
console.log(formatted);

// JSON TO OBJECT
console.log("\n--- JSON to Object ---");

let jsonData = '{"name":"Bob","age":30,"city":"Boston"}';
let obj = JSON.parse(jsonData);
console.log("Parsed Object:", obj);
console.log("Name:", obj.name);
console.log("Type:", typeof obj);

// ARRAY TO JSON
console.log("\n--- Array to JSON ---");

let numbers = [1, 2, 3, 4, 5];
let jsonArray = JSON.stringify(numbers);
console.log("JSON Array:", jsonArray);

// JSON TO ARRAY
let parsedArray = JSON.parse(jsonArray);
console.log("Parsed Array:", parsedArray);

// NESTED OBJECTS
console.log("\n--- Nested Objects ---");

let employee = {
    id: 101,
    name: "Charlie",
    department: {
        name: "IT",
        location: "Building A"
    },
    skills: ["JavaScript", "Python", "SQL"]
};

let empJson = JSON.stringify(employee, null, 2);
console.log("Employee JSON:");
console.log(empJson);

// FILTERING PROPERTIES
console.log("\n--- Filtering Properties ---");

let user = {
    name: "David",
    age: 28,
    password: "secret123",
    email: "david@example.com"
};

// Only include specific properties
let filtered = JSON.stringify(user, ["name", "email"], 2);
console.log("Filtered JSON:");
console.log(filtered);

// ERROR HANDLING
console.log("\n--- Error Handling ---");

try {
    let invalidJson = '{"name": "Eve", age: 25}';  // Missing quotes
    let parsed = JSON.parse(invalidJson);
} catch (error) {
    console.log("Parse Error:", error.message);
}

// WORKING WITH DATES
console.log("\n--- Working with Dates ---");

let data = {
    name: "Frank",
    createdAt: new Date()
};

let dataJson = JSON.stringify(data);
console.log("With Date:", dataJson);

// Date becomes string, need to convert back
let parsedData = JSON.parse(dataJson);
parsedData.createdAt = new Date(parsedData.createdAt);
console.log("Parsed Date:", parsedData.createdAt);
