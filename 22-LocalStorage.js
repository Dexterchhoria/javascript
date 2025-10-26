// 22 - LocalStorage and SessionStorage (Browser only)

/*
This demonstrates browser storage APIs.
Run in browser console or include in HTML file.
*/

console.log("--- LocalStorage ---");

// STORING DATA
// localStorage.setItem("name", "Alice");
// localStorage.setItem("age", "25");
// localStorage.setItem("city", "New York");

// RETRIEVING DATA
// let name = localStorage.getItem("name");
// console.log("Name:", name);

// STORING OBJECTS (must stringify)
let user = {
    name: "Bob",
    age: 30,
    email: "bob@example.com"
};

// localStorage.setItem("user", JSON.stringify(user));

// RETRIEVING OBJECTS (must parse)
// let storedUser = JSON.parse(localStorage.getItem("user"));
// console.log("User:", storedUser);

// REMOVING ITEM
// localStorage.removeItem("age");

// CLEAR ALL
// localStorage.clear();

// CHECK IF KEY EXISTS
// if (localStorage.getItem("name")) {
//     console.log("Name exists");
// }

console.log("\n--- SessionStorage ---");

// Same API as localStorage, but data cleared when tab closes
// sessionStorage.setItem("tempData", "value");
// let temp = sessionStorage.getItem("tempData");
// sessionStorage.removeItem("tempData");
// sessionStorage.clear();

console.log("\nNote: LocalStorage and SessionStorage work only in browsers.");
console.log("LocalStorage: Persists even after browser closes");
console.log("SessionStorage: Cleared when tab/window closes");
