// 03 - Operators in JavaScript

// ARITHMETIC OPERATORS
console.log("--- Arithmetic Operators ---");
let a = 10, b = 3;
console.log("a + b =", a + b);   // Addition
console.log("a - b =", a - b);   // Subtraction
console.log("a * b =", a * b);   // Multiplication
console.log("a / b =", a / b);   // Division (returns float)
console.log("a % b =", a % b);   // Modulus
console.log("a ** b =", a ** b); // Exponentiation (ES7)

// COMPARISON OPERATORS
console.log("\n--- Comparison Operators ---");
console.log("a == b:", a == b);   // Equal (type coercion)
console.log("a === b:", a === b); // Strict equal (no coercion)
console.log("a != b:", a != b);   // Not equal
console.log("a !== b:", a !== b); // Strict not equal
console.log("a > b:", a > b);
console.log("a < b:", a < b);
console.log("a >= b:", a >= b);
console.log("a <= b:", a <= b);

// == vs ===
console.log("\n--- == vs === ---");
console.log("5 == '5':", 5 == '5');   // true (type coercion)
console.log("5 === '5':", 5 === '5'); // false (strict)

// LOGICAL OPERATORS
console.log("\n--- Logical Operators ---");
let x = true, y = false;
console.log("x && y:", x && y);  // AND
console.log("x || y:", x || y);  // OR
console.log("!x:", !x);          // NOT

// ASSIGNMENT OPERATORS
console.log("\n--- Assignment Operators ---");
let num = 10;
num += 5;  // num = num + 5
console.log("num += 5:", num);
num -= 3;
console.log("num -= 3:", num);
num *= 2;
console.log("num *= 2:", num);
num /= 4;
console.log("num /= 4:", num);
num %= 3;
console.log("num %= 3:", num);

// INCREMENT/DECREMENT
console.log("\n--- Increment/Decrement ---");
let count = 5;
console.log("count:", count);
console.log("count++:", count++);  // Post-increment
console.log("After:", count);
console.log("++count:", ++count);  // Pre-increment
console.log("count--:", count--);
console.log("After:", count);

// TERNARY OPERATOR
console.log("\n--- Ternary Operator ---");
let age = 20;
let status = (age >= 18) ? "Adult" : "Minor";
console.log("Status:", status);

// NULLISH COALESCING (??) - ES2020
console.log("\n--- Nullish Coalescing ---");
let value1 = null ?? "default";
let value2 = undefined ?? "default";
let value3 = 0 ?? "default";
console.log("null ?? 'default':", value1);
console.log("undefined ?? 'default':", value2);
console.log("0 ?? 'default':", value3);

// OPTIONAL CHAINING (?.) - ES2020
console.log("\n--- Optional Chaining ---");
let user = { name: "Alice" };
console.log("user?.name:", user?.name);
console.log("user?.age:", user?.age);
console.log("user?.address?.city:", user?.address?.city);
