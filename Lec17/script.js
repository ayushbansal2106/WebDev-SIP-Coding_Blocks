// Lec 17 - Create async examples using promises and async/await

// ===== 1: Basic setTimeout (Async Behavior) =====
console.log("--- 1: setTimeout ---");

console.log("Start");

setTimeout(function() {
    console.log("This runs after 2 seconds");
}, 2000);

console.log("End (this prints before the timeout!)");


// ===== 2: Creating a Simple Promise =====
console.log("\n--- 2: Simple Promise ---");

let myPromise = new Promise(function(resolve, reject) {
    let success = true;

    setTimeout(function() {
        if (success) {
            resolve("Data fetched successfully!");
        } else {
            reject("Something went wrong!");
        }
    }, 1000);
});

// using the promise
myPromise
    .then(function(result) {
        console.log("Success:", result);
    })
    .catch(function(error) {
        console.log("Error:", error);
    });


// ===== 3: Promise - Simulating API Call =====
console.log("\n--- 3: Fake API Call ---");

function fetchUser(userId) {
    return new Promise(function(resolve, reject) {
        setTimeout(function() {
            if (userId > 0) {
                resolve({
                    id: userId,
                    name: "Ayush",
                    email: "ayush@example.com"
                });
            } else {
                reject("Invalid user ID!");
            }
        }, 1500);
    });
}

fetchUser(1)
    .then(function(user) {
        console.log("Got user:", user);
    })
    .catch(function(err) {
        console.log("Error:", err);
    });


// ===== 4: Promise Chaining =====
console.log("\n--- 4: Promise Chaining ---");

function step1() {
    return new Promise(function(resolve) {
        setTimeout(function() {
            console.log("Step 1 done");
            resolve("Step 1 data");
        }, 500);
    });
}

function step2(prevData) {
    return new Promise(function(resolve) {
        setTimeout(function() {
            console.log("Step 2 done, got:", prevData);
            resolve("Step 2 data");
        }, 500);
    });
}

function step3(prevData) {
    return new Promise(function(resolve) {
        setTimeout(function() {
            console.log("Step 3 done, got:", prevData);
            resolve("All steps complete!");
        }, 500);
    });
}

// chain them together
step1()
    .then(function(data) { return step2(data); })
    .then(function(data) { return step3(data); })
    .then(function(result) { console.log(result); });


// ===== 5: Async/Await - Cleaner Syntax =====
console.log("\n--- 5: Async/Await ---");

// same fetchUser function but using async/await
async function getUser() {
    try {
        let user = await fetchUser(1);
        console.log("Async/Await - Got user:", user);
    } catch (error) {
        console.log("Async/Await - Error:", error);
    }
}

getUser();


// ===== 6: Async/Await with Multiple Calls =====
console.log("\n--- 6: Multiple Async Calls ---");

function fetchProduct(id) {
    return new Promise(function(resolve) {
        setTimeout(function() {
            resolve({ id: id, name: "Product " + id, price: id * 100 });
        }, 500);
    });
}

async function getAllProducts() {
    try {
        let product1 = await fetchProduct(1);
        let product2 = await fetchProduct(2);
        let product3 = await fetchProduct(3);

        console.log("Products:");
        console.log(product1);
        console.log(product2);
        console.log(product3);
    } catch (error) {
        console.log("Error:", error);
    }
}

getAllProducts();


// ===== 7: Promise.all - Run Promises Together =====
console.log("\n--- 7: Promise.all ---");

async function fetchAllAtOnce() {
    try {
        // all three run at the same time (parallel)
        let results = await Promise.all([
            fetchProduct(10),
            fetchProduct(20),
            fetchProduct(30)
        ]);

        console.log("All products at once:", results);
    } catch (error) {
        console.log("Error:", error);
    }
}

fetchAllAtOnce();
