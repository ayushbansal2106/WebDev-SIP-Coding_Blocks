// Lec 14 - Solve pattern-based and number-based JavaScript problems

// ===== PROBLEM 1: Right Triangle Star Pattern =====
console.log("--- Pattern 1: Right Triangle ---");
// *
// **
// ***
// ****
// *****

let rows = 5;
for (let i = 1; i <= rows; i++) {
    let line = "";
    for (let j = 1; j <= i; j++) {
        line = line + "* ";
    }
    console.log(line);
}


// ===== PROBLEM 2: Inverted Triangle =====
console.log("\n--- Pattern 2: Inverted Triangle ---");
// *****
// ****
// ***
// **
// *

for (let i = rows; i >= 1; i--) {
    let line = "";
    for (let j = 1; j <= i; j++) {
        line = line + "* ";
    }
    console.log(line);
}


// ===== PROBLEM 3: Number Pattern =====
console.log("\n--- Pattern 3: Number Pattern ---");
// 1
// 1 2
// 1 2 3
// 1 2 3 4
// 1 2 3 4 5

for (let i = 1; i <= 5; i++) {
    let line = "";
    for (let j = 1; j <= i; j++) {
        line = line + j + " ";
    }
    console.log(line);
}


// ===== PROBLEM 4: Check Prime Number =====
console.log("\n--- Problem 4: Prime Number Check ---");

function isPrime(num) {
    if (num <= 1) return false;
    if (num <= 3) return true;

    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false;  // divisible, so not prime
        }
    }
    return true;  // no divisor found, it's prime
}

console.log("Is 7 prime?", isPrime(7));    // true
console.log("Is 10 prime?", isPrime(10));  // false
console.log("Is 13 prime?", isPrime(13));  // true


// ===== PROBLEM 5: Fibonacci Series =====
console.log("\n--- Problem 5: Fibonacci Series ---");

let count = 10;  // how many fibonacci numbers to print
let first = 0;
let second = 1;
let series = first + " " + second;

for (let i = 2; i < count; i++) {
    let next = first + second;
    series = series + " " + next;
    first = second;
    second = next;
}

console.log("Fibonacci:", series);


// ===== PROBLEM 6: Reverse a Number =====
console.log("\n--- Problem 6: Reverse a Number ---");

let original = 12345;
let reversed = 0;
let numCopy = original;

while (numCopy > 0) {
    let lastDigit = numCopy % 10;      // get last digit
    reversed = reversed * 10 + lastDigit; // add to reversed
    numCopy = Math.floor(numCopy / 10);   // remove last digit
}

console.log("Original:", original);
console.log("Reversed:", reversed);


// ===== PROBLEM 7: Palindrome Check =====
console.log("\n--- Problem 7: Palindrome Check ---");

function isPalindrome(num) {
    let str = num.toString();
    let reversedStr = str.split("").reverse().join("");
    return str === reversedStr;
}

console.log("Is 121 palindrome?", isPalindrome(121));    // true
console.log("Is 123 palindrome?", isPalindrome(123));    // false
console.log("Is 1221 palindrome?", isPalindrome(1221));  // true


// ===== PROBLEM 8: Factorial =====
console.log("\n--- Problem 8: Factorial ---");

function factorial(n) {
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result = result * i;
    }
    return result;
}

console.log("5! =", factorial(5));   // 120
console.log("7! =", factorial(7));   // 5040


// ===== PROBLEM 9: Sum of Digits =====
console.log("\n--- Problem 9: Sum of Digits ---");

let number = 9876;
let sum = 0;
let copy = number;

while (copy > 0) {
    sum = sum + (copy % 10);
    copy = Math.floor(copy / 10);
}

console.log("Sum of digits of", number, "is", sum);  // 30
