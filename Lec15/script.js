// Lec 15 - Create reusable functions and closure-based examples

// ===== 1: Regular Function =====
console.log("--- 1: Regular Function ---");

function greet(name) {
    return "Hello, " + name + "!";
}

console.log(greet("Ayush"));
console.log(greet("Rahul"));


// ===== 2: Arrow Function =====
console.log("\n--- 2: Arrow Function ---");

// same thing but shorter syntax
const add = (a, b) => {
    return a + b;
};

// even shorter for single expression
const multiply = (a, b) => a * b;

console.log("5 + 3 =", add(5, 3));
console.log("5 * 3 =", multiply(5, 3));


// ===== 3: Default Parameters =====
console.log("\n--- 3: Default Parameters ---");

function welcome(name = "Guest", course = "Web Dev") {
    console.log(`Welcome ${name}! You are enrolled in ${course}.`);
}

welcome("Ayush", "React");  // uses given values
welcome("Priya");            // course defaults to "Web Dev"
welcome();                   // both default


// ===== 4: Function Returning a Function =====
console.log("\n--- 4: Function Returning Function ---");

function createGreeter(greeting) {
    // this inner function is returned
    return function(name) {
        console.log(greeting + ", " + name + "!");
    };
}

let sayHello = createGreeter("Hello");
let sayHi = createGreeter("Hi");

sayHello("Ayush");  // Hello, Ayush!
sayHi("Rahul");     // Hi, Rahul!


// ===== 5: Higher-Order Function =====
console.log("\n--- 5: Higher-Order Function ---");

// a function that takes another function as input
function doMath(num1, num2, operation) {
    return operation(num1, num2);
}

let result1 = doMath(10, 5, (a, b) => a + b);
let result2 = doMath(10, 5, (a, b) => a - b);
let result3 = doMath(10, 5, (a, b) => a * b);

console.log("10 + 5 =", result1);
console.log("10 - 5 =", result2);
console.log("10 * 5 =", result3);


// ===== 6: Closure - Counter =====
console.log("\n--- 6: Closure Counter ---");

function createCounter() {
    let count = 0;  // this variable is "closed over"

    return {
        increment: function() {
            count++;
            console.log("Count:", count);
        },
        decrement: function() {
            count--;
            console.log("Count:", count);
        },
        getCount: function() {
            return count;
        }
    };
}

let counter = createCounter();
counter.increment();  // Count: 1
counter.increment();  // Count: 2
counter.increment();  // Count: 3
counter.decrement();  // Count: 2
console.log("Final count:", counter.getCount());  // 2


// ===== 7: Closure - Private Variable =====
console.log("\n--- 7: Closure - Bank Account ---");

function createAccount(initialBalance) {
    let balance = initialBalance;  // private variable

    return {
        deposit: function(amount) {
            balance = balance + amount;
            console.log(`Deposited ₹${amount}. Balance: ₹${balance}`);
        },
        withdraw: function(amount) {
            if (amount > balance) {
                console.log("Not enough balance!");
            } else {
                balance = balance - amount;
                console.log(`Withdrew ₹${amount}. Balance: ₹${balance}`);
            }
        },
        checkBalance: function() {
            console.log(`Current Balance: ₹${balance}`);
        }
    };
}

let myAccount = createAccount(1000);
myAccount.checkBalance();    // ₹1000
myAccount.deposit(500);      // ₹1500
myAccount.withdraw(200);     // ₹1300
myAccount.withdraw(2000);   // Not enough balance!


// ===== 8: Callback Function =====
console.log("\n--- 8: Callback Function ---");

function fetchData(callback) {
    console.log("Fetching data...");
    // simulating a delay with some work
    let data = "Hello from server!";
    callback(data);
}

fetchData(function(result) {
    console.log("Got data:", result);
});
