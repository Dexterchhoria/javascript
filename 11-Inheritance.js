// 11 - Inheritance in JavaScript

// BASE CLASS
class Animal {
    constructor(name) {
        this.name = name;
    }
    
    eat() {
        console.log(`${this.name} is eating.`);
    }
    
    sleep() {
        console.log(`${this.name} is sleeping.`);
    }
    
    makeSound() {
        console.log("Animal makes a sound.");
    }
}

// DERIVED CLASS
class Dog extends Animal {
    constructor(name, breed) {
        super(name);  // Call parent constructor
        this.breed = breed;
    }
    
    makeSound() {
        console.log(`${this.name} barks: Woof!`);
    }
    
    fetch() {
        console.log(`${this.name} is fetching the ball.`);
    }
}

class Cat extends Animal {
    constructor(name) {
        super(name);
    }
    
    makeSound() {
        console.log(`${this.name} meows: Meow!`);
    }
}

// USAGE
console.log("--- Inheritance ---");
let dog = new Dog("Buddy", "Golden Retriever");
dog.eat();
dog.makeSound();
dog.fetch();

console.log();
let cat = new Cat("Whiskers");
cat.sleep();
cat.makeSound();

// POLYMORPHISM
console.log("\n--- Polymorphism ---");
let animals = [
    new Dog("Max", "Labrador"),
    new Cat("Fluffy"),
    new Dog("Rex", "German Shepherd")
];

animals.forEach(animal => {
    animal.makeSound();
});
