// =========================
// Progress Page
// =========================

function updateProgress() {

    const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));

    if (!currentUser) {
        window.location.href = "login.html";
        return;
    }

    let tasks = JSON.parse(localStorage.getItem("studentTasks")) || [];

    // Show only the logged-in user's tasks
    tasks = tasks.filter(task => task.userEmail === currentUser.email);

    const total = tasks.length;

    const completed = tasks.filter(task => task.completed).length;

    const pending = total - completed;

    const percentage =
        total === 0 ? 0 : Math.round((completed / total) * 100);

    const totalElement = document.getElementById("total");
    const completedElement = document.getElementById("completed");
    const pendingElement = document.getElementById("pending");
    const percentageElement = document.getElementById("percentage");
    const progressFill = document.getElementById("progressFill");
    const messageElement = document.getElementById("message");

    if (totalElement) totalElement.textContent = total;
    if (completedElement) completedElement.textContent = completed;
    if (pendingElement) pendingElement.textContent = pending;
    if (percentageElement) percentageElement.textContent = percentage + "%";
    if (progressFill) progressFill.style.width = percentage + "%";

    let message = "Start completing your tasks!";

    if (percentage === 100 && total > 0) {
        message = "🎉 Excellent! You completed all your tasks!";
    } else if (percentage >= 75) {
        message = "🔥 Amazing work! You are almost there!";
    } else if (percentage >= 40) {
        message = "👍 Good progress! Keep going!";
    } else if (percentage > 0) {
        message = "💪 Great start! Keep working!";
    }

    if (messageElement) {
        messageElement.textContent = message;
    }
}

// Load page
document.addEventListener("DOMContentLoaded", updateProgress);

// Refresh when localStorage changes
window.addEventListener("storage", updateProgress);
