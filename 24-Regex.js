// 24 - Regular Expressions

// CREATING REGEX
console.log("--- Creating Regex ---");

// Literal notation
let regex1 = /hello/;

// Constructor
let regex2 = new RegExp("hello");

console.log("regex1:", regex1);
console.log("regex2:", regex2);

// TESTING PATTERNS
console.log("\n--- Testing Patterns ---");

let pattern = /javascript/i;  // i = case insensitive
console.log("Test 'JavaScript':", pattern.test("JavaScript"));
console.log("Test 'Python':", pattern.test("Python"));

// MATCHING
console.log("\n--- Matching ---");

let text = "The quick brown fox jumps over the lazy dog";
let match = text.match(/quick/);
console.log("Match:", match);

// Global flag
let globalMatch = text.match(/o/g);
console.log("All 'o':", globalMatch);

// SEARCH
console.log("\n--- Search ---");
let index = text.search(/fox/);
console.log("Index of 'fox':", index);

// REPLACE
console.log("\n--- Replace ---");
let replaced = text.replace(/fox/, "cat");
console.log("Replaced:", replaced);

// Replace all
let replacedAll = text.replace(/o/g, "0");
console.log("Replace all 'o':", replacedAll);

// COMMON PATTERNS
console.log("\n--- Common Patterns ---");

// Digits
let digitPattern = /\d+/;
console.log("Has digits:", digitPattern.test("abc123"));

// Email validation
let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
console.log("Valid email:", emailPattern.test("user@example.com"));
console.log("Invalid email:", emailPattern.test("invalid.email"));

// Phone number
let phonePattern = /^\d{3}-\d{3}-\d{4}$/;
console.log("Valid phone:", phonePattern.test("123-456-7890"));

// GROUPS
console.log("\n--- Groups ---");
let datePattern = /(\d{4})-(\d{2})-(\d{2})/;
let dateMatch = "2024-01-15".match(datePattern);
console.log("Full match:", dateMatch[0]);
console.log("Year:", dateMatch[1]);
console.log("Month:", dateMatch[2]);
console.log("Day:", dateMatch[3]);

// FLAGS
console.log("\n--- Flags ---");
// g - global
// i - case insensitive
// m - multiline
// s - dotall
// u - unicode
// y - sticky

let flagPattern = /hello/gi;
console.log("Flags:", flagPattern.flags);
