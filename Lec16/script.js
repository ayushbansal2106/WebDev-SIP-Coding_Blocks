// Lec 16 - Perform array and object-based data operations

// ===== 1: Basic Array Operations =====
console.log("--- 1: Basic Array Operations ---");

let fruits = ["Apple", "Banana", "Mango"];
console.log("Fruits:", fruits);

// add to end
fruits.push("Orange");
console.log("After push:", fruits);

// remove from end
fruits.pop();
console.log("After pop:", fruits);

// add to start
fruits.unshift("Grapes");
console.log("After unshift:", fruits);

// remove from start
fruits.shift();
console.log("After shift:", fruits);

console.log("Length:", fruits.length);


// ===== 2: forEach - Loop Through Array =====
console.log("\n--- 2: forEach ---");

let colors = ["Red", "Green", "Blue", "Yellow"];

colors.forEach(function(color, index) {
    console.log(index + ":", color);
});


// ===== 3: map - Transform Array =====
console.log("\n--- 3: map ---");

let numbers = [1, 2, 3, 4, 5];

// double each number
let doubled = numbers.map(function(num) {
    return num * 2;
});

console.log("Original:", numbers);
console.log("Doubled:", doubled);


// ===== 4: filter - Keep Matching Items =====
console.log("\n--- 4: filter ---");

let marks = [85, 42, 73, 55, 90, 38, 67];

// keep only passing marks (above 50)
let passed = marks.filter(function(mark) {
    return mark >= 50;
});

console.log("All marks:", marks);
console.log("Passed:", passed);


// ===== 5: reduce - Combine Into One Value =====
console.log("\n--- 5: reduce ---");

let prices = [100, 250, 50, 300, 75];

// find total price
let total = prices.reduce(function(sum, price) {
    return sum + price;
}, 0);

console.log("Prices:", prices);
console.log("Total:", total);


// ===== 6: find - Get First Match =====
console.log("\n--- 6: find ---");

let ages = [12, 18, 25, 14, 30];

// find first person who is 18 or older
let firstAdult = ages.find(function(age) {
    return age >= 18;
});

console.log("Ages:", ages);
console.log("First adult age:", firstAdult);


// ===== 7: Working with Objects =====
console.log("\n--- 7: Objects ---");

let student = {
    name: "Ayush",
    age: 20,
    course: "B.Tech CSE",
    college: "Rayat Bahra University"
};

// accessing properties
console.log("Name:", student.name);
console.log("Course:", student.course);

// adding a new property
student.year = 2;
console.log("Year:", student.year);

// looping through object keys
for (let key in student) {
    console.log(key + ":", student[key]);
}


// ===== 8: Array of Objects =====
console.log("\n--- 8: Array of Objects ---");

let students = [
    { name: "Ayush", marks: 85 },
    { name: "Priya", marks: 92 },
    { name: "Rahul", marks: 67 },
    { name: "Neha", marks: 78 },
    { name: "Amit", marks: 45 }
];

// get names of students who scored above 70
let toppers = students
    .filter(function(s) { return s.marks > 70; })
    .map(function(s) { return s.name; });

console.log("Students above 70:", toppers);

// find student with highest marks
let topper = students.reduce(function(best, current) {
    return current.marks > best.marks ? current : best;
});

console.log("Topper:", topper.name, "with", topper.marks, "marks");


// ===== 9: Destructuring =====
console.log("\n--- 9: Destructuring ---");

// array destructuring
let [first, second, third] = ["HTML", "CSS", "JavaScript"];
console.log("First:", first);    // HTML
console.log("Second:", second);  // CSS

// object destructuring
let { name, age, course } = student;
console.log(`${name} is ${age} years old studying ${course}`);


// ===== 10: Spread Operator =====
console.log("\n--- 10: Spread Operator ---");

let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];

// combine arrays
let combined = [...arr1, ...arr2];
console.log("Combined:", combined);

// copy an object
let studentCopy = { ...student, city: "Chandigarh" };
console.log("Student copy:", studentCopy);
