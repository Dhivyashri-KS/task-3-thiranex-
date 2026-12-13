// Get HTML elements
const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");
const filterButtons = document.querySelectorAll(".filter-btn");

// Load tasks from Local Storage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

// Save tasks to Local Storage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks
function renderTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {
        if (currentFilter === "active") return !task.completed;
        if (currentFilter === "completed") return task.completed;
        return true;
    });

    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        li.className = "task-item";
        li.dataset.id = task.id;

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <input type="checkbox" class="complete-btn"
                ${task.completed ? "checked" : ""}>

            <span class="task-text"></span>

            <button class="edit-btn">Edit</button>
            <button class="delete-btn">Delete</button>
        `;

        li.querySelector(".task-text").textContent = task.text;

        taskList.appendChild(li);
    });

    const remaining = tasks.filter(task => !task.completed).length;

    taskCount.textContent = `${remaining} tasks remaining`;
}

// Add new task
function addTask() {
    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    const newTask = {
        id: Date.now().toString(),
        text: text,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    renderTasks();

    taskInput.value = "";
}

// Add button event
addBtn.addEventListener("click", addTask);

// Press Enter to add task
taskInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        addTask();
    }
});

// Event delegation for task actions
taskList.addEventListener("click", event => {
    const li = event.target.closest(".task-item");

    if (!li) return;

    const taskId = li.dataset.id;
    const task = tasks.find(task => task.id === taskId);

    if (!task) return;

    // Delete task
    if (event.target.classList.contains("delete-btn")) {
        tasks = tasks.filter(task => task.id !== taskId);
    }

    // Edit task
    else if (event.target.classList.contains("edit-btn")) {
        const updatedText = prompt("Edit your task:", task.text);

        if (updatedText !== null && updatedText.trim() !== "") {
            task.text = updatedText.trim();
        }
    } 
    else {
        return;
    }

    saveTasks();
    renderTasks();
});

// Mark task as completed
taskList.addEventListener("change", event => {
    if (event.target.classList.contains("complete-btn")) {
        const li = event.target.closest(".task-item");
        const taskId = li.dataset.id;

        const task = tasks.find(task => task.id === taskId);

        if (task) {
            task.completed = event.target.checked;
        }

        saveTasks();
        renderTasks();
    }
});

// Filter tasks
filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        currentFilter = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        renderTasks();
    });
});

// Display saved tasks when page loads
renderTasks();