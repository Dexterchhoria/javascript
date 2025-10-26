// 08 - Objects in JavaScript

// OBJECT CREATION
console.log("--- Object Creation ---");

// Object literal
let person = {
    name: "Alice",
    age: 25,
    city: "New York"
};
console.log("Person:", person);

// ACCESSING PROPERTIES
console.log("\n--- Accessing Properties ---");
console.log("Name:", person.name);        // Dot notation
console.log("Age:", person["age"]);       // Bracket notation

// ADDING/MODIFYING PROPERTIES
console.log("\n--- Adding/Modifying Properties ---");
person.email = "alice@example.com";
person.age = 26;
console.log("Updated person:", person);

// DELETING PROPERTIES
console.log("\n--- Deleting Properties ---");
delete person.city;
console.log("After delete:", person);

// METHODS IN OBJECTS
console.log("\n--- Object Methods ---");
let calculator = {
    add: function(a, b) {
        return a + b;
    },
    // Shorthand method syntax
    subtract(a, b) {
        return a - b;
    }
};
console.log("Add:", calculator.add(5, 3));
console.log("Subtract:", calculator.subtract(10, 4));

// THIS KEYWORD
console.log("\n--- This Keyword ---");
let user = {
    name: "Bob",
    greet: function() {
        console.log(`Hello, I'm ${this.name}`);
    }
};
user.greet();

// OBJECT CONSTRUCTOR
console.log("\n--- Object Constructor ---");
function Person(name, age) {
    this.name = name;
    this.age = age;
    this.display = function() {
        console.log(`${this.name}, ${this.age}`);
    };
}

let person1 = new Person("Charlie", 30);
person1.display();

// OBJECT.KEYS, VALUES, ENTRIES
console.log("\n--- Object Methods ---");
let car = {
    brand: "Toyota",
    model: "Camry",
    year: 2020
};

console.log("Keys:", Object.keys(car));
console.log("Values:", Object.values(car));
console.log("Entries:", Object.entries(car));

// OBJECT.ASSIGN - Copy/Merge
console.log("\n--- Object.assign ---");
let obj1 = { a: 1, b: 2 };
let obj2 = { c: 3, d: 4 };
let merged = Object.assign({}, obj1, obj2);
console.log("Merged:", merged);

// SPREAD OPERATOR
console.log("\n--- Spread Operator ---");
let original = { x: 1, y: 2 };
let copy = { ...original, z: 3 };
console.log("Copy:", copy);

// DESTRUCTURING
console.log("\n--- Destructuring ---");
let { name, age } = person;
console.log("Name:", name, "Age:", age);

// Destructuring with rename
let { name: userName, age: userAge } = person;
console.log("userName:", userName);

// NESTED OBJECTS
console.log("\n--- Nested Objects ---");
let employee = {
    name: "David",
    position: "Developer",
    address: {
        street: "123 Main St",
        city: "Boston",
        zip: "02101"
    }
};
console.log("City:", employee.address.city);

// OPTIONAL CHAINING
console.log("\n--- Optional Chaining ---");
console.log("Zip:", employee?.address?.zip);
console.log("Country:", employee?.address?.country);

// CHECKING PROPERTIES
console.log("\n--- Checking Properties ---");
console.log("Has 'name':", "name" in person);
console.log("Has 'salary':", "salary" in person);
console.log("hasOwnProperty:", person.hasOwnProperty("name"));
