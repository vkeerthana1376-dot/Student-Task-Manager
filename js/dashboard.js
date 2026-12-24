function updateDashboard() {

    const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));

    if (!currentUser) {
        window.location.href = "login.html";
        return;
    }

    let tasks = JSON.parse(localStorage.getItem("studentTasks") || "[]");

    tasks = tasks.filter(task => task.userEmail === currentUser.email);

    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const pending = total - completed;

    document.getElementById("totalTasks").textContent = total;
    document.getElementById("pendingTasks").textContent = pending;
    document.getElementById("completedTasks").textContent = completed;
}

document.addEventListener("DOMContentLoaded", updateDashboard);

window.addEventListener("storage", updateDashboard);
