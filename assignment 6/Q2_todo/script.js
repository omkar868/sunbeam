
let taskInput = document.getElementById("taskInput");

let addTask = document.getElementById("addTask");

let taskList = document.getElementById("taskList");

let totalTasks = document.getElementById("totalTasks");

let completedTasks = document.getElementById("completedTasks");

addTask.addEventListener("click", function() {

    let taskText = taskInput.value.trim();

    // Prevent empty tasks
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create list item
    let li = document.createElement("li");

    // Create left section
    let taskLeft = document.createElement("div");
    taskLeft.className = "task-left";

    // Create checkbox
    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // Create task text
    let span = document.createElement("span");
    span.innerText = taskText;

    // Mark task as completed
    checkbox.addEventListener("change", function() {

        if (checkbox.checked) {
            span.classList.add("completed");
        }
        else {
            span.classList.remove("completed");
        }

        updateCount();
    });

    // Create delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.className = "delete-btn";

    // Delete task
    deleteBtn.addEventListener("click", function() {
        li.remove();
        updateCount();
    });

    // Add elements to list
    taskLeft.appendChild(checkbox);
    taskLeft.appendChild(span);

    li.appendChild(taskLeft);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    // Clear input
    taskInput.value = "";

    updateCount();
});

// Update total and completed tasks
function updateCount() {

    let tasks = taskList.querySelectorAll("li");

    let completed = taskList.querySelectorAll(
        "input[type='checkbox']:checked"
    );

    totalTasks.innerText = tasks.length;

    completedTasks.innerText = completed.length;
}

// Add task using Enter key
taskInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        addTask.click();
    }

});
