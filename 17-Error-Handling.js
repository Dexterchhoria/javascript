// 17 - Error Handling

// TRY-CATCH
console.log("--- Try-Catch ---");

try {
    let result = 10 / 0;  // Infinity, not an error in JS
    console.log("Result:", result);
    
    // This will throw an error
    let obj = null;
    console.log(obj.property);
} catch (error) {
    console.log("Error caught:", error.message);
    console.log("Error type:", error.name);
}

// TRY-CATCH-FINALLY
console.log("\n--- Try-Catch-Finally ---");

try {
    console.log("Trying...");
    throw new Error("Something went wrong!");
} catch (error) {
    console.log("Caught:", error.message);
} finally {
    console.log("Finally block always executes");
}

// THROWING ERRORS
console.log("\n--- Throwing Errors ---");

function divide(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero!");
    }
    return a / b;
}

try {
    console.log(divide(10, 2));
    console.log(divide(10, 0));
} catch (error) {
    console.log("Error:", error.message);
}

// CUSTOM ERRORS
console.log("\n--- Custom Errors ---");

class ValidationError extends Error {
    constructor(message) {
        super(message);
        this.name = "ValidationError";
    }
}

function validateAge(age) {
    if (age < 0) {
        throw new ValidationError("Age cannot be negative");
    }
    if (age < 18) {
        throw new ValidationError("Must be 18 or older");
    }
    return true;
}

try {
    validateAge(-5);
} catch (error) {
    if (error instanceof ValidationError) {
        console.log("Validation Error:", error.message);
    } else {
        console.log("Unknown Error:", error.message);
    }
}

// ERROR TYPES
console.log("\n--- Error Types ---");

try {
    // ReferenceError
    console.log(undefinedVariable);
} catch (error) {
    console.log("ReferenceError:", error.message);
}

try {
    // TypeError
    null.method();
} catch (error) {
    console.log("TypeError:", error.message);
}

try {
    // SyntaxError (can't be caught in same scope)
    // eval("invalid syntax {");
} catch (error) {
    console.log("SyntaxError:", error.message);
}
