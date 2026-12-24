// =========================
// Dashboard
// =========================

function updateDashboard() {

    const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));

    if (!currentUser) {
        window.location.href = "login.html";
        return;
    }

    let tasks = JSON.parse(localStorage.getItem("studentTasks")) || [];

    // Only logged-in user's tasks
    tasks = tasks.filter(task => task.userEmail === currentUser.email);

    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const pending = total - completed;

    const totalElement = document.getElementById("totalTasks");
    const pendingElement = document.getElementById("pendingTasks");
    const completedElement = document.getElementById("completedTasks");

    if (totalElement) totalElement.textContent = total;
    if (pendingElement) pendingElement.textContent = pending;
    if (completedElement) completedElement.textContent = completed;
}

// Load when page opens
document.addEventListener("DOMContentLoaded", updateDashboard);

// Refresh automatically if localStorage changes
window.addEventListener("storage", updateDashboard);
