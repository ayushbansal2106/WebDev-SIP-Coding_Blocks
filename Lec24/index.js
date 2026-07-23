// Lec 24 - Node.js Command-Line Application

// ===== Part 1: Using process.argv =====
// Run: node index.js hello world
// process.argv[0] = path to node
// process.argv[1] = path to this file
// process.argv[2], [3], ... = our arguments

console.log("===== Part 1: Command Line Arguments =====");
console.log("All arguments:", process.argv);
console.log("Your arguments:", process.argv.slice(2));


// ===== Part 2: Simple CLI Calculator =====
// Run: node index.js 10 + 5

console.log("\n===== Part 2: CLI Calculator =====");

let num1 = parseFloat(process.argv[2]);
let operator = process.argv[3];
let num2 = parseFloat(process.argv[4]);

if (num1 && operator && num2) {
    let result;

    if (operator === "+") result = num1 + num2;
    else if (operator === "-") result = num1 - num2;
    else if (operator === "*") result = num1 * num2;
    else if (operator === "/") result = num1 / num2;
    else {
        console.log("Invalid operator! Use +, -, *, /");
    }

    if (result !== undefined) {
        console.log(`${num1} ${operator} ${num2} = ${result}`);
    }
} else {
    console.log("Usage: node index.js <num1> <operator> <num2>");
    console.log("Example: node index.js 10 + 5");
}


// ===== Part 3: Interactive Input using readline =====

console.log("\n===== Part 3: Interactive Greeting =====");

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("What is your name? ", function(name) {
    console.log(`Hello, ${name}! Welcome to Node.js!`);

    rl.question("What is your favorite language? ", function(lang) {
        console.log(`Great! ${lang} is an awesome language!`);

        rl.question("How old are you? ", function(age) {
            console.log(`You are ${age} years old. Keep learning!`);
            console.log("\nGoodbye, " + name + "!");
            rl.close();
        });
    });
});
