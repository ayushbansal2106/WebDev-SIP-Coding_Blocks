// Lec 20 - Todo App with LocalStorage

// get elements
let taskInput = document.getElementById("task-input");
let addBtn = document.getElementById("add-btn");
let taskList = document.getElementById("task-list");
let clearBtn = document.getElementById("clear-btn");

// load tasks from localStorage (or start with empty array)
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


// function to save tasks to localStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


// function to display all tasks on the page
function displayTasks() {
    // clear the list first
    taskList.innerHTML = "";

    // loop through tasks and create li for each
    tasks.forEach(function(task, index) {
        let li = document.createElement("li");

        // add "done" class if task is completed
        if (task.done) {
            li.classList.add("done");
        }

        // task text (click to toggle done)
        let span = document.createElement("span");
        span.textContent = task.text;
        span.style.cursor = "pointer";
        span.addEventListener("click", function() {
            tasks[index].done = !tasks[index].done;
            saveTasks();
            displayTasks();
        });

        // delete button
        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";
        deleteBtn.addEventListener("click", function() {
            tasks.splice(index, 1);  // remove from array
            saveTasks();
            displayTasks();
        });

        li.appendChild(span);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}


// add new task
addBtn.addEventListener("click", function() {
    let text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    // add to tasks array
    tasks.push({ text: text, done: false });

    // save and display
    saveTasks();
    displayTasks();

    // clear input
    taskInput.value = "";
});

// allow pressing Enter to add task
taskInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addBtn.click();
    }
});


// clear all tasks
clearBtn.addEventListener("click", function() {
    tasks = [];
    localStorage.removeItem("tasks");
    displayTasks();
});


// load tasks when page opens
displayTasks();
