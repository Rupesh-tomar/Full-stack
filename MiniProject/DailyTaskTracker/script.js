let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");
let taskCount = document.getElementById("taskCount");

addBtn.addEventListener("click", function() {

    let task = taskInput.value.trim();

    if(task === "") {
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");

    let span = document.createElement("span");
    span.innerText = task;

    let completeBtn = document.createElement("button");
    completeBtn.innerText = "Complete";

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";

    completeBtn.addEventListener("click", function() {
        span.style.textDecoration = "line-through";
    });

    deleteBtn.addEventListener("click", function() {
        li.remove();
        updateCount();
    });

    li.appendChild(span);
    li.appendChild(completeBtn);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    taskInput.value = "";

    updateCount();
});

function updateCount() {
    let total = taskList.children.length;
    taskCount.innerText = "Total Tasks: " + total;
}