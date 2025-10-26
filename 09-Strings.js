// 09 - Strings in JavaScript

// STRING CREATION
console.log("--- String Creation ---");
let str1 = "Hello";
let str2 = 'World';
let str3 = `Template Literal`;
console.log(str1, str2, str3);

// STRING LENGTH
console.log("\n--- String Length ---");
console.log("Length:", str1.length);

// STRING CONCATENATION
console.log("\n--- Concatenation ---");
let greeting = str1 + " " + str2;
console.log("Concatenated:", greeting);

// TEMPLATE LITERALS
console.log("\n--- Template Literals ---");
let name = "Alice";
let age = 25;
let message = `My name is ${name} and I'm ${age} years old`;
console.log(message);

// Multi-line strings
let multiLine = `This is
a multi-line
string`;
console.log(multiLine);

// ACCESSING CHARACTERS
console.log("\n--- Accessing Characters ---");
let text = "JavaScript";
console.log("First char:", text[0]);
console.log("Last char:", text[text.length - 1]);
console.log("charAt(4):", text.charAt(4));

// STRING METHODS
console.log("\n--- String Methods ---");

// Case conversion
console.log("toUpperCase:", text.toUpperCase());
console.log("toLowerCase:", text.toLowerCase());

// Searching
console.log("indexOf('a'):", text.indexOf('a'));
console.log("lastIndexOf('a'):", text.lastIndexOf('a'));
console.log("includes('Script'):", text.includes('Script'));
console.log("startsWith('Java'):", text.startsWith('Java'));
console.log("endsWith('Script'):", text.endsWith('Script'));

// SUBSTRING METHODS
console.log("\n--- Substring Methods ---");
let sentence = "Hello World JavaScript";
console.log("substring(0, 5):", sentence.substring(0, 5));
console.log("slice(6, 11):", sentence.slice(6, 11));
console.log("slice(-10):", sentence.slice(-10));

// REPLACE
console.log("\n--- Replace ---");
let original = "Hello World";
let replaced = original.replace("World", "JavaScript");
console.log("Replaced:", replaced);

// Replace all (ES2021)
let text2 = "cat cat cat";
let replacedAll = text2.replaceAll("cat", "dog");
console.log("Replace all:", replacedAll);

// SPLIT
console.log("\n--- Split ---");
let words = sentence.split(" ");
console.log("Split:", words);

let chars = "a,b,c,d".split(",");
console.log("Split by comma:", chars);

// TRIM
console.log("\n--- Trim ---");
let spaces = "  Hello World  ";
console.log("Original:", `'${spaces}'`);
console.log("trim():", `'${spaces.trim()}'`);
console.log("trimStart():", `'${spaces.trimStart()}'`);
console.log("trimEnd():", `'${spaces.trimEnd()}'`);

// REPEAT
console.log("\n--- Repeat ---");
console.log("Repeat:", "Ha".repeat(3));

// PADDING
console.log("\n--- Padding ---");
let num = "5";
console.log("padStart:", num.padStart(3, "0"));
console.log("padEnd:", num.padEnd(3, "0"));

// STRING TO ARRAY
console.log("\n--- String to Array ---");
let str = "Hello";
let arr = str.split("");
console.log("Array:", arr);

// Array to String
let joined = arr.join("");
console.log("Joined:", joined);

// ESCAPE CHARACTERS
console.log("\n--- Escape Characters ---");
console.log("New line: Line1\nLine2");
console.log("Tab: Column1\tColumn2");
console.log("Quote: He said \"Hello\"");
console.log("Backslash: C:\\Users\\");
