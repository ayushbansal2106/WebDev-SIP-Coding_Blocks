// Lec 22 - Fetch API Data and Display

let container = document.getElementById("data-container");
let loading = document.getElementById("loading");

// ===== Fetch Users =====
document.getElementById("fetch-users-btn").addEventListener("click", async function() {
    // show loading
    loading.textContent = "Loading users...";
    container.innerHTML = "";

    try {
        // fetch data from API
        let response = await fetch("https://jsonplaceholder.typicode.com/users");
        let users = await response.json();

        // hide loading
        loading.textContent = "";

        // create a card for each user
        users.forEach(function(user) {
            let card = document.createElement("div");
            card.className = "card";

            card.innerHTML = `
                <h3>${user.name}</h3>
                <p><strong>Username:</strong> ${user.username}</p>
                <p><strong>Company:</strong> ${user.company.name}</p>
                <p><strong>City:</strong> ${user.address.city}</p>
                <p class="email">${user.email}</p>
            `;

            container.appendChild(card);
        });

    } catch (error) {
        loading.textContent = "Error loading data! Check your internet.";
        console.log("Error:", error);
    }
});


// ===== Fetch Posts =====
document.getElementById("fetch-posts-btn").addEventListener("click", async function() {
    loading.textContent = "Loading posts...";
    container.innerHTML = "";

    try {
        // only fetch first 12 posts
        let response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=12");
        let posts = await response.json();

        loading.textContent = "";

        posts.forEach(function(post) {
            let card = document.createElement("div");
            card.className = "card";

            card.innerHTML = `
                <h3>${post.title}</h3>
                <p>${post.body}</p>
            `;

            container.appendChild(card);
        });

    } catch (error) {
        loading.textContent = "Error loading data!";
        console.log("Error:", error);
    }
});
