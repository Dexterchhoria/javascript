// 04 - Control Flow Statements

// IF STATEMENT
console.log("--- If Statement ---");
let age = 18;
if (age >= 18) {
    console.log("You are an adult.");
}

// IF-ELSE STATEMENT
console.log("\n--- If-Else Statement ---");
let score = 75;
if (score >= 60) {
    console.log("You passed!");
} else {
    console.log("You failed.");
}

// IF-ELSE IF-ELSE LADDER
console.log("\n--- If-Else If-Else ---");
if (score >= 90) {
    console.log("Grade: A");
} else if (score >= 80) {
    console.log("Grade: B");
} else if (score >= 70) {
    console.log("Grade: C");
} else if (score >= 60) {
    console.log("Grade: D");
} else {
    console.log("Grade: F");
}

// NESTED IF
console.log("\n--- Nested If ---");
let hasLicense = true;
if (age >= 18) {
    if (hasLicense) {
        console.log("You can drive.");
    } else {
        console.log("You need a license.");
    }
} else {
    console.log("You are too young to drive.");
}

// SWITCH STATEMENT
console.log("\n--- Switch Statement ---");
let day = 3;
switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
    case 7:
        console.log("Weekend");
        break;
    default:
        console.log("Invalid day");
}

// SWITCH WITH STRING
console.log("\n--- Switch with String ---");
let grade = "B";
switch (grade) {
    case "A":
        console.log("Excellent!");
        break;
    case "B":
        console.log("Good job!");
        break;
    case "C":
        console.log("Fair.");
        break;
    default:
        console.log("Keep trying!");
}

// TRUTHY AND FALSY VALUES
console.log("\n--- Truthy and Falsy ---");
// Falsy: false, 0, "", null, undefined, NaN
// Everything else is truthy

if (0) {
    console.log("This won't print");
}

if ("hello") {
    console.log("Non-empty string is truthy");
}

if ([]) {
    console.log("Empty array is truthy");
}
