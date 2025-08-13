const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function addTask() {
    if (inputBox.value === '') {
        alert("You must write something");
    } else {
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);

        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }
    inputBox.value = "";
    saveData();
    updateTaskStats();
}

listContainer.addEventListener("click", function (e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
        saveData();
        updateTaskStats();
    }
    else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        saveData();
        updateTaskStats();
    }
}, false);

function saveData() {
    localStorage.setItem("data", listContainer.innerHTML);
}

function showTask() {
    listContainer.innerHTML = localStorage.getItem("data");
    updateTaskStats();
}
showTask();

function updateTaskStats() {
    const total = document.querySelectorAll("#list-container li").length;
    const completed = document.querySelectorAll("#list-container li.checked").length;
    document.getElementById("total-tasks").textContent = `Total Tasks: ${total}`;
    document.getElementById("completed-tasks").textContent = `Completed: ${completed}`;
}


listContainer.addEventListener("dblclick", function(e) {
    if (e.target.tagName === "LI") {
        let newText = prompt("Edit your task:", e.target.firstChild.textContent);
        if (newText) {
            e.target.firstChild.textContent = newText;
            saveData();
        }
    }
});

function clearAllTasks() {
    if (confirm("Are you sure you want to delete all tasks?")) {
        listContainer.innerHTML = "";
        saveData();
        updateTaskStats();
    }
}