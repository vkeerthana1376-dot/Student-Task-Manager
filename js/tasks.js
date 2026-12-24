// =========================
// Check Login
// =========================
const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));

if (!currentUser) {
    window.location.href = "login.html";
}

// =========================
// Get Logged-in User Tasks
// =========================
function getTasks() {
    const allTasks = JSON.parse(localStorage.getItem("studentTasks")) || [];

    return allTasks.filter(task => task.userEmail === currentUser.email);
}

// =========================
// Save Tasks
// =========================
function saveTasks(tasks) {
    let allTasks = JSON.parse(localStorage.getItem("studentTasks")) || [];

    // Remove current user's old tasks
    allTasks = allTasks.filter(task => task.userEmail !== currentUser.email);

    // Add updated tasks
    allTasks.push(...tasks);

    localStorage.setItem("studentTasks", JSON.stringify(allTasks));

    // Notify dashboard/progress
    window.dispatchEvent(new Event("storage"));
}

// =========================
// Add Task
// =========================
function addTask() {

    const title = document.getElementById("taskTitle").value.trim();
    const subject = document.getElementById("taskSubject").value.trim();
    const dueDate = document.getElementById("taskDate").value;
    const priority = document.getElementById("taskPriority").value;

    if (title === "" || subject === "" || dueDate === "") {
        alert("Please fill all fields.");
        return;
    }

    const tasks = getTasks();

    tasks.push({
        id: Date.now(),
        userEmail: currentUser.email,
        title,
        subject,
        dueDate,
        priority,
        completed: false
    });

    saveTasks(tasks);

    document.getElementById("taskTitle").value = "";
    document.getElementById("taskSubject").value = "";
    document.getElementById("taskDate").value = "";
    document.getElementById("taskPriority").selectedIndex = 0;

    displayTasks();
}

// =========================
// Display Tasks
// =========================
function displayTasks() {

    const taskList = document.getElementById("taskList");

    if (!taskList) return;

    let tasks = getTasks();

    const searchBox = document.getElementById("searchTask");

    let keyword = "";

    if (searchBox) {
        keyword = searchBox.value.toLowerCase().trim();
    }

    tasks = tasks.filter(task =>
        task.title.toLowerCase().includes(keyword) ||
        task.subject.toLowerCase().includes(keyword)
    );

    tasks.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));

    taskList.innerHTML = "";

    if (tasks.length === 0) {
        taskList.innerHTML = "<p>No tasks found.</p>";
        return;
    }

    const today = new Date().toISOString().split("T")[0];

    tasks.forEach(task => {

        const card = document.createElement("div");
        card.className = "task-item";

        if (!task.completed && task.dueDate < today) {
            card.style.border = "2px solid red";
        }

        card.innerHTML = `
            <h3>${task.title}</h3>

            <p><strong>Subject:</strong> ${task.subject}</p>

            <p><strong>Due Date:</strong> ${task.dueDate}</p>

            <p><strong>Priority:</strong> ${task.priority}</p>

            <p><strong>Status:</strong> ${task.completed ? "Completed ✅" : "Pending ⏳"}</p>

            <button onclick="toggleTask(${task.id})">
                ${task.completed ? "Undo" : "Complete"}
            </button>

            <button onclick="editTask(${task.id})">
                Edit
            </button>

            <button onclick="deleteTask(${task.id})">
                Delete
            </button>
        `;

        taskList.appendChild(card);

    });

}

// =========================
// Complete Task
// =========================
function toggleTask(id) {

    const tasks = getTasks();

    const task = tasks.find(t => t.id === id);

    if (!task) return;

    task.completed = !task.completed;

    saveTasks(tasks);

    displayTasks();

}

// =========================
// Edit Task
// =========================
function editTask(id) {

    const tasks = getTasks();

    const task = tasks.find(t => t.id === id);

    if (!task) return;

    const title = prompt("Task Title", task.title);

    if (title === null) return;

    const subject = prompt("Subject", task.subject);

    if (subject === null) return;

    const dueDate = prompt("Due Date (YYYY-MM-DD)", task.dueDate);

    if (dueDate === null) return;

    const priority = prompt(
        "Priority (High/Medium/Low)",
        task.priority
    );

    if (priority === null) return;

    task.title = title.trim();
    task.subject = subject.trim();
    task.dueDate = dueDate.trim();
    task.priority = priority.trim();

    saveTasks(tasks);

    displayTasks();

}

// =========================
// Delete Task
// =========================
function deleteTask(id) {

    if (!confirm("Delete this task?")) {
        return;
    }

    let tasks = getTasks();

    tasks = tasks.filter(task => task.id !== id);

    saveTasks(tasks);

    displayTasks();

}

// =========================
// Search Tasks
// =========================
const searchInput = document.getElementById("searchTask");

if (searchInput) {
    searchInput.addEventListener("keyup", displayTasks);
}

// =========================
// Load Tasks
// =========================
document.addEventListener("DOMContentLoaded", () => {
    displayTasks();
});
