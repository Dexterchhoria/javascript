// 23 - Fetch API (Browser/Node.js 18+)

/*
Fetch API for making HTTP requests.
Works in browsers and Node.js 18+
*/

// BASIC GET REQUEST
console.log("--- Basic GET Request ---");

async function fetchData() {
    try {
        let response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
        let data = await response.json();
        console.log("Data:", data);
    } catch (error) {
        console.log("Error:", error.message);
    }
}

// fetchData();

// GET REQUEST WITH THEN
console.log("\n--- GET with Then ---");

function fetchWithThen() {
    fetch("https://jsonplaceholder.typicode.com/users/1")
        .then(response => response.json())
        .then(data => console.log("User:", data))
        .catch(error => console.log("Error:", error));
}

// fetchWithThen();

// POST REQUEST
console.log("\n--- POST Request ---");

async function postData() {
    try {
        let response = await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: "New Post",
                body: "This is the content",
                userId: 1
            })
        });
        
        let data = await response.json();
        console.log("Created:", data);
    } catch (error) {
        console.log("Error:", error.message);
    }
}

// postData();

// PUT REQUEST
console.log("\n--- PUT Request ---");

async function updateData() {
    try {
        let response = await fetch("https://jsonplaceholder.typicode.com/posts/1", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                id: 1,
                title: "Updated Title",
                body: "Updated content",
                userId: 1
            })
        });
        
        let data = await response.json();
        console.log("Updated:", data);
    } catch (error) {
        console.log("Error:", error.message);
    }
}

// updateData();

// DELETE REQUEST
console.log("\n--- DELETE Request ---");

async function deleteData() {
    try {
        let response = await fetch("https://jsonplaceholder.typicode.com/posts/1", {
            method: "DELETE"
        });
        
        console.log("Deleted:", response.ok);
    } catch (error) {
        console.log("Error:", error.message);
    }
}

// deleteData();

console.log("\nNote: Uncomment function calls to test API requests");
console.log("Using JSONPlaceholder fake API for testing");
