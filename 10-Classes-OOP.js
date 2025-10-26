// 10 - Classes and Object-Oriented Programming (ES6)

// CLASS DEFINITION
console.log("--- Class Definition ---");
class Person {
    // Constructor
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    
    // Method
    greet() {
        console.log(`Hello, I'm ${this.name}`);
    }
    
    // Method
    display() {
        console.log(`Name: ${this.name}, Age: ${this.age}`);
    }
}

// Creating objects
let person1 = new Person("Alice", 25);
let person2 = new Person("Bob", 30);

person1.greet();
person1.display();

// GETTERS AND SETTERS
console.log("\n--- Getters and Setters ---");
class Rectangle {
    constructor(width, height) {
        this._width = width;
        this._height = height;
    }
    
    get area() {
        return this._width * this._height;
    }
    
    get width() {
        return this._width;
    }
    
    set width(value) {
        if (value > 0) {
            this._width = value;
        }
    }
}

let rect = new Rectangle(5, 3);
console.log("Area:", rect.area);
rect.width = 10;
console.log("New area:", rect.area);
