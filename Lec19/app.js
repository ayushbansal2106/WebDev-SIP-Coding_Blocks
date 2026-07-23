// Lec 19 - DOM Interactions

// ===== 1: Change Text on Button Click =====
let changeBtn = document.getElementById("change-btn");
let myText = document.getElementById("my-text");

changeBtn.addEventListener("click", function() {
    myText.textContent = "The text has been changed!";
    myText.style.color = "green";
    myText.style.fontWeight = "bold";
});


// ===== 2: Greet User =====
let greetBtn = document.getElementById("greet-btn");
let nameInput = document.getElementById("name-input");
let output = document.getElementById("output");

greetBtn.addEventListener("click", function() {
    let name = nameInput.value;

    if (name === "") {
        output.textContent = "Please enter your name!";
        output.style.background = "#ffe0e0";
    } else {
        output.textContent = "Hello, " + name + "! Welcome!";
        output.style.background = "#e0ffe0";
    }
});


// ===== 3: Add Items to List Dynamically =====
let addBtn = document.getElementById("add-btn");
let itemInput = document.getElementById("item-input");
let itemList = document.getElementById("item-list");

addBtn.addEventListener("click", function() {
    let itemText = itemInput.value;

    if (itemText === "") {
        alert("Please enter an item!");
        return;
    }

    // create a new li element
    let newItem = document.createElement("li");
    newItem.textContent = itemText;

    // add it to the list
    itemList.appendChild(newItem);

    // clear the input
    itemInput.value = "";
});


// ===== 4: Change Color on Click =====
let colorBtn = document.getElementById("color-btn");
let colorBox = document.getElementById("color-box");

let colors = ["#e74c3c", "#2ecc71", "#3498db", "#f39c12", "#9b59b6", "#1abc9c"];
let colorIndex = 0;

colorBtn.addEventListener("click", function() {
    colorBox.style.background = colors[colorIndex];
    colorIndex++;

    // go back to first color when we reach the end
    if (colorIndex >= colors.length) {
        colorIndex = 0;
    }
});


// ===== 5: Counter =====
let counterDisplay = document.getElementById("counter-display");
let plusBtn = document.getElementById("plus-btn");
let minusBtn = document.getElementById("minus-btn");
let resetBtn = document.getElementById("reset-btn");

let count = 0;

plusBtn.addEventListener("click", function() {
    count++;
    counterDisplay.textContent = count;
});

minusBtn.addEventListener("click", function() {
    count--;
    counterDisplay.textContent = count;
});

resetBtn.addEventListener("click", function() {
    count = 0;
    counterDisplay.textContent = count;
});
