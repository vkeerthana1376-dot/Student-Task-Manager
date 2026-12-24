
// Check whether the student is logged in
let currentUser = JSON.parse(localStorage.getItem("loggedInUser"));

if (!currentUser) {
    window.location.href = "login.html";
}

// Get tasks belonging to the logged-in student
function getTasks() {
    const allTasks = JSON.parse(localStorage.getItem("studentTasks") || "[]");

    return allTasks.filter(task => task.userEmail === currentUser.email);
}

// Save tasks without affecting other students' tasks
function saveTasks(tasks) {
    let allTasks = JSON.parse(localStorage.getItem("studentTasks") || "[]");

    allTasks = allTasks.filter(task => task.userEmail !== currentUser.email);

    allTasks.push(...tasks);

    localStorage.setItem("studentTasks", JSON.stringify(allTasks));
}

// Add new task
function addTask() {
    const title = document.getElementById("taskTitle").value.trim();
    const subject = document.getElementById("taskSubject").value.trim();
    const dueDate = document.getElementById("taskDate").value;
    const priority = document.getElementById("taskPriority").value;

    if (!title || !subject || !dueDate) {
        alert("Please fill all the fields!");
        return;
    }

    const tasks = getTasks();

    tasks.push({
        id: Date.now(),
        userEmail: currentUser.email,
        title: title,
        subject: subject,
        dueDate: dueDate,
        priority: priority,
        completed: false
    });

    saveTasks(tasks);
    displayTasks();

    document.getElementById("taskTitle").value = "";
    document.getElementById("taskSubject").value = "";
    document.getElementById("taskDate").value = "";
}

// Display and search tasks
function displayTasks() {
    const tasks = getTasks();
    const list = document.getElementById("taskList");

    if (!list) return;

    const searchInput = document.getElementById("searchTask");
    const search = searchInput ? searchInput.value.toLowerCase().trim() : "";

    list.innerHTML = "";

    const filteredTasks = tasks.filter(task =>
        task.title.toLowerCase().includes(search) ||
        task.subject.toLowerCase().includes(search)
    );

    if (filteredTasks.length === 0) {
        list.innerHTML = "<p>No tasks found!</p>";
        return;
    }

    filteredTasks.forEach(task => {
        const item = document.createElement("div");
        item.className = "task-item";

        const title = document.createElement("h3");
        title.textContent = task.title;

        const details = document.createElement("p");
        details.textContent =
            task.subject + " | Due: " + task.dueDate +
            " | Priority: " + task.priority;

        const status = document.createElement("p");
        status.textContent = task.completed ? "Completed" : "Pending";

        const completeButton = document.createElement("button");
        completeButton.textContent =
            task.completed ? "Undo Complete" : "Mark Complete";

        completeButton.onclick = () => toggleTask(task.id);

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.onclick = () => editTask(task.id);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.onclick = () => deleteTask(task.id);

        item.append(title, details, status, completeButton, editButton, deleteButton);

        list.appendChild(item);
    });
}

// Mark task as completed or pending
function toggleTask(id) {
    const tasks = getTasks();
    const task = tasks.find(t => t.id === id);

    if (task) {
        task.completed = !task.completed;
        saveTasks(tasks);
        displayTasks();
    }
}

// Edit task
function editTask(id) {
    const tasks = getTasks();
    const task = tasks.find(t => t.id === id);

    if (!task) return;

    const newTitle = prompt("Enter task name:", task.title);
    if (newTitle === null) return;

    const newSubject = prompt("Enter subject:", task.subject);
    if (newSubject === null) return;

    const newDate = prompt("Enter due date (YYYY-MM-DD):", task.dueDate);
    if (newDate === null) return;

    if (!newTitle.trim() || !newSubject.trim() || !newDate.trim()) {
        alert("Please enter all task details!");
        return;
    }

    task.title = newTitle.trim();
    task.subject = newSubject.trim();
    task.dueDate = newDate.trim();

    saveTasks(tasks);
    displayTasks();
}

// Delete task
function deleteTask(id) {
    if (!confirm("Are you sure you want to delete this task?")) {
        return;
    }

    const tasks = getTasks().filter(t => t.id !== id);

    saveTasks(tasks);
    displayTasks();
}

// Load tasks when page opens
document.addEventListener("DOMContentLoaded", displayTasks);
