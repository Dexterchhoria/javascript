// 21 - DOM Manipulation (Browser only)

/*
This file demonstrates DOM manipulation concepts.
To run this code, include it in an HTML file:

<!DOCTYPE html>
<html>
<head>
    <title>DOM Manipulation</title>
</head>
<body>
    <h1 id="title">Hello World</h1>
    <p class="text">Paragraph 1</p>
    <p class="text">Paragraph 2</p>
    <button id="btn">Click Me</button>
    <div id="container"></div>
    
    <script src="21-DOM-Manipulation.js"></script>
</body>
</html>
*/

// SELECTING ELEMENTS
console.log("--- Selecting Elements ---");

// By ID
// let title = document.getElementById("title");

// By class name
// let paragraphs = document.getElementsByClassName("text");

// By tag name
// let allParagraphs = document.getElementsByTagName("p");

// Query selector (CSS selector)
// let firstPara = document.querySelector(".text");
// let allParas = document.querySelectorAll(".text");

// MODIFYING CONTENT
console.log("\n--- Modifying Content ---");

// innerHTML - sets HTML content
// title.innerHTML = "New <strong>Title</strong>";

// textContent - sets text only
// title.textContent = "Plain Text Title";

// innerText - similar to textContent
// title.innerText = "Another Title";

// MODIFYING ATTRIBUTES
console.log("\n--- Modifying Attributes ---");

// Get attribute
// let id = title.getAttribute("id");

// Set attribute
// title.setAttribute("class", "main-title");

// Remove attribute
// title.removeAttribute("class");

// Direct property access
// title.id = "new-id";
// title.className = "title-class";

// MODIFYING STYLES
console.log("\n--- Modifying Styles ---");

// Inline styles
// title.style.color = "blue";
// title.style.fontSize = "32px";
// title.style.backgroundColor = "yellow";

// CREATING ELEMENTS
console.log("\n--- Creating Elements ---");

// Create element
// let newDiv = document.createElement("div");
// newDiv.textContent = "New div element";
// newDiv.className = "box";

// Append to container
// let container = document.getElementById("container");
// container.appendChild(newDiv);

// Insert before
// container.insertBefore(newDiv, container.firstChild);

// REMOVING ELEMENTS
console.log("\n--- Removing Elements ---");

// Remove element
// newDiv.remove();

// Remove child
// container.removeChild(newDiv);

// EVENT LISTENERS
console.log("\n--- Event Listeners ---");

// Click event
// let button = document.getElementById("btn");
// button.addEventListener("click", function() {
//     console.log("Button clicked!");
// });

// Multiple events
// button.addEventListener("mouseover", () => {
//     console.log("Mouse over button");
// });

// Event object
// button.addEventListener("click", (event) => {
//     console.log("Event type:", event.type);
//     console.log("Target:", event.target);
// });

console.log("\nNote: This code requires a browser environment with HTML.");
console.log("Run it in an HTML file to see DOM manipulation in action.");
