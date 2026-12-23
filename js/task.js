function getTasks() {
    return JSON.parse(localStorage.getItem("studentTasks") || "[]");
}

function saveTasks(tasks) {
    localStorage.setItem("studentTasks", JSON.stringify(tasks));
}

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

function displayTasks() {
    const tasks = getTasks();
    const list = document.getElementById("taskList");

    list.innerHTML = "";

    tasks.forEach(task => {
        const item = document.createElement("div");
        item.className = "task-item";

        const title = document.createElement("h3");
        title.textContent = task.title;

        const details = document.createElement("p");
        details.textContent =
            task.subject + " | Due: " + task.dueDate +
            " | Priority: " + task.priority;

        const completeButton = document.createElement("button");
        completeButton.textContent =
            task.completed ? "Completed" : "Mark Complete";

        completeButton.onclick = () => toggleTask(task.id);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.onclick = () => deleteTask(task.id);

        item.append(title, details, completeButton, deleteButton);
        list.appendChild(item);
    });
}

function toggleTask(id) {
    const tasks = getTasks();

    const task = tasks.find(t => t.id === id);

    if (task) {
        task.completed = !task.completed;
        saveTasks(tasks);
        displayTasks();
    }
}

function deleteTask(id) {
    const tasks = getTasks().filter(t => t.id !== id);
    saveTasks(tasks);
    displayTasks();
}

document.addEventListener("DOMContentLoaded", displayTasks);
