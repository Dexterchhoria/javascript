// 25 - Design Patterns in JavaScript

// SINGLETON PATTERN
console.log("--- Singleton Pattern ---");

const Singleton = (function() {
    let instance;
    
    function createInstance() {
        return {
            name: "Singleton Instance",
            showMessage() {
                console.log("Singleton instance");
            }
        };
    }
    
    return {
        getInstance() {
            if (!instance) {
                instance = createInstance();
            }
            return instance;
        }
    };
})();

let s1 = Singleton.getInstance();
let s2 = Singleton.getInstance();
console.log("Same instance:", s1 === s2);

// FACTORY PATTERN
console.log("\n--- Factory Pattern ---");

class Circle {
    draw() {
        console.log("Drawing Circle");
    }
}

class Square {
    draw() {
        console.log("Drawing Square");
    }
}

class ShapeFactory {
    static createShape(type) {
        switch(type) {
            case "circle":
                return new Circle();
            case "square":
                return new Square();
            default:
                return null;
        }
    }
}

let shape1 = ShapeFactory.createShape("circle");
let shape2 = ShapeFactory.createShape("square");
shape1.draw();
shape2.draw();

// MODULE PATTERN
console.log("\n--- Module Pattern ---");

const Calculator = (function() {
    // Private variables
    let result = 0;
    
    // Private function
    function log(msg) {
        console.log(`[Calculator] ${msg}`);
    }
    
    // Public API
    return {
        add(a, b) {
            result = a + b;
            log(`Added ${a} + ${b} = ${result}`);
            return result;
        },
        getResult() {
            return result;
        }
    };
})();

Calculator.add(5, 3);
console.log("Result:", Calculator.getResult());

// OBSERVER PATTERN
console.log("\n--- Observer Pattern ---");

class Subject {
    constructor() {
        this.observers = [];
    }
    
    subscribe(observer) {
        this.observers.push(observer);
    }
    
    unsubscribe(observer) {
        this.observers = this.observers.filter(obs => obs !== observer);
    }
    
    notify(data) {
        this.observers.forEach(observer => observer.update(data));
    }
}

class Observer {
    constructor(name) {
        this.name = name;
    }
    
    update(data) {
        console.log(`${this.name} received: ${data}`);
    }
}

let subject = new Subject();
let obs1 = new Observer("Observer1");
let obs2 = new Observer("Observer2");

subject.subscribe(obs1);
subject.subscribe(obs2);
subject.notify("Hello Observers!");
