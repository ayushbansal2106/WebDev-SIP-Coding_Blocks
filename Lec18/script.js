// Lec 18 - Create class-based models and methods

// ===== 1: Basic Class =====
console.log("--- 1: Basic Class ---");

class Person {
    // constructor runs when we create a new object
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    // method
    introduce() {
        console.log(`Hi, I'm ${this.name} and I'm ${this.age} years old.`);
    }
}

let person1 = new Person("Ayush", 20);
let person2 = new Person("Priya", 22);

person1.introduce();
person2.introduce();


// ===== 2: Class with Multiple Methods =====
console.log("\n--- 2: Calculator Class ---");

class Calculator {
    constructor() {
        this.result = 0;
    }

    add(num) {
        this.result = this.result + num;
        return this;  // allows chaining
    }

    subtract(num) {
        this.result = this.result - num;
        return this;
    }

    multiply(num) {
        this.result = this.result * num;
        return this;
    }

    getResult() {
        return this.result;
    }

    reset() {
        this.result = 0;
        return this;
    }
}

let calc = new Calculator();
calc.add(10).add(5).subtract(3).multiply(2);
console.log("Result:", calc.getResult());  // (10 + 5 - 3) * 2 = 24


// ===== 3: Inheritance (extends) =====
console.log("\n--- 3: Inheritance ---");

class Student extends Person {
    constructor(name, age, course, marks) {
        super(name, age);  // call parent constructor
        this.course = course;
        this.marks = marks;
    }

    // student has its own method
    showDetails() {
        console.log(`${this.name}, Age: ${this.age}, Course: ${this.course}, Marks: ${this.marks}`);
    }

    // check if passed
    hasPassed() {
        return this.marks >= 40;
    }
}

let s1 = new Student("Ayush", 20, "B.Tech CSE", 85);
let s2 = new Student("Rahul", 21, "BCA", 35);

s1.introduce();    // method from Person (parent)
s1.showDetails();  // method from Student
console.log("Ayush passed:", s1.hasPassed());

s2.showDetails();
console.log("Rahul passed:", s2.hasPassed());


// ===== 4: Getters and Setters =====
console.log("\n--- 4: Getters and Setters ---");

class Product {
    constructor(name, price) {
        this.name = name;
        this._price = price;  // underscore means "private-ish"
    }

    // getter - access like a property
    get price() {
        return "₹" + this._price;
    }

    // setter - validate before setting
    set price(newPrice) {
        if (newPrice < 0) {
            console.log("Price cannot be negative!");
        } else {
            this._price = newPrice;
        }
    }

    display() {
        console.log(`${this.name} - ${this.price}`);
    }
}

let laptop = new Product("Gaming Laptop", 75000);
laptop.display();

laptop.price = 80000;  // uses setter
laptop.display();

laptop.price = -500;  // setter rejects negative


// ===== 5: Bank Account Class =====
console.log("\n--- 5: Bank Account ---");

class BankAccount {
    constructor(owner, balance) {
        this.owner = owner;
        this.balance = balance;
    }

    deposit(amount) {
        this.balance = this.balance + amount;
        console.log(`${this.owner} deposited ₹${amount}. Balance: ₹${this.balance}`);
    }

    withdraw(amount) {
        if (amount > this.balance) {
            console.log("Insufficient balance!");
        } else {
            this.balance = this.balance - amount;
            console.log(`${this.owner} withdrew ₹${amount}. Balance: ₹${this.balance}`);
        }
    }

    showBalance() {
        console.log(`${this.owner}'s Balance: ₹${this.balance}`);
    }
}

let acc = new BankAccount("Ayush", 5000);
acc.showBalance();
acc.deposit(2000);
acc.withdraw(1500);
acc.withdraw(10000);  // not enough


// ===== 6: To-Do List Class =====
console.log("\n--- 6: To-Do List ---");

class TodoList {
    constructor() {
        this.tasks = [];
    }

    addTask(task) {
        this.tasks.push({ name: task, done: false });
        console.log(`Added: "${task}"`);
    }

    completeTask(index) {
        if (index >= 0 && index < this.tasks.length) {
            this.tasks[index].done = true;
            console.log(`Completed: "${this.tasks[index].name}"`);
        }
    }

    showTasks() {
        console.log("\nAll Tasks:");
        this.tasks.forEach(function(task, i) {
            let status = task.done ? "✅" : "❌";
            console.log(`${i + 1}. ${status} ${task.name}`);
        });
    }
}

let myTodos = new TodoList();
myTodos.addTask("Learn HTML");
myTodos.addTask("Learn CSS");
myTodos.addTask("Learn JavaScript");
myTodos.completeTask(0);
myTodos.completeTask(1);
myTodos.showTasks();
