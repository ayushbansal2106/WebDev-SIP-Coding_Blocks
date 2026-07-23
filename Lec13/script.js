// Lec 13 - Solve basic JavaScript problems using variables and operators

// ===== PROBLEM 1: Variables and Data Types =====
console.log("--- Problem 1: Variables ---");

let myName = "Ayush";
let age = 20;
let isStudent = true;
const college = "Rayat Bahra University";

console.log("Name:", myName);
console.log("Age:", age);
console.log("Is Student:", isStudent);
console.log("College:", college);

// checking types
console.log("Type of myName:", typeof myName);    // string
console.log("Type of age:", typeof age);           // number
console.log("Type of isStudent:", typeof isStudent); // boolean


// ===== PROBLEM 2: Arithmetic Operators =====
console.log("\n--- Problem 2: Arithmetic ---");

let a = 15;
let b = 4;

console.log("a + b =", a + b);   // 19
console.log("a - b =", a - b);   // 11
console.log("a * b =", a * b);   // 60
console.log("a / b =", a / b);   // 3.75
console.log("a % b =", a % b);   // 3 (remainder)


// ===== PROBLEM 3: Swap Two Numbers =====
console.log("\n--- Problem 3: Swap Two Numbers ---");

let x = 10;
let y = 20;
console.log("Before swap: x =", x, "y =", y);

// using a temporary variable
let temp = x;
x = y;
y = temp;
console.log("After swap: x =", x, "y =", y);


// ===== PROBLEM 4: Comparison Operators =====
console.log("\n--- Problem 4: Comparisons ---");

let num1 = 10;
let num2 = "10";

console.log("num1 == num2:", num1 == num2);   // true (loose, converts type)
console.log("num1 === num2:", num1 === num2); // false (strict, checks type too)
console.log("num1 != num2:", num1 != num2);   // false
console.log("num1 > 5:", num1 > 5);           // true
console.log("num1 < 5:", num1 < 5);           // false


// ===== PROBLEM 5: Logical Operators =====
console.log("\n--- Problem 5: Logical Operators ---");

let hasID = true;
let ageCheck = 18;

// AND - both must be true
console.log("Has ID AND age >= 18:", hasID && ageCheck >= 18); // true

// OR - at least one must be true
console.log("Has ID OR age >= 21:", hasID || ageCheck >= 21); // true

// NOT - flips the value
console.log("NOT hasID:", !hasID); // false


// ===== PROBLEM 6: Even or Odd =====
console.log("\n--- Problem 6: Even or Odd ---");

let number = 7;

if (number % 2 === 0) {
    console.log(number, "is Even");
} else {
    console.log(number, "is Odd");
}


// ===== PROBLEM 7: Find the Largest of Three Numbers =====
console.log("\n--- Problem 7: Largest of Three ---");

let p = 25;
let q = 42;
let r = 18;

if (p >= q && p >= r) {
    console.log(p, "is the largest");
} else if (q >= p && q >= r) {
    console.log(q, "is the largest");
} else {
    console.log(r, "is the largest");
}


// ===== PROBLEM 8: Simple Calculator =====
console.log("\n--- Problem 8: Simple Calculator ---");

let num = 10;
let num3 = 3;
let operator = "+";

if (operator === "+") {
    console.log("Result:", num + num3);
} else if (operator === "-") {
    console.log("Result:", num - num3);
} else if (operator === "*") {
    console.log("Result:", num * num3);
} else if (operator === "/") {
    console.log("Result:", num / num3);
} else {
    console.log("Invalid operator");
}


// ===== PROBLEM 9: Template Literals =====
console.log("\n--- Problem 9: Template Literals ---");

let firstName = "Ayush";
let lastName = "Bansal";
let myAge = 20;

// using backticks and ${} for template literals
let message = `My name is ${firstName} ${lastName} and I am ${myAge} years old.`;
console.log(message);
