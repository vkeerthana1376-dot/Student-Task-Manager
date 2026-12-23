function updateDashboard() {

    // Get tasks saved in browser storage
    let tasks = JSON.parse(
        localStorage.getItem("studentTasks") || "[]"
    );

    // Calculate task statistics
    let total = tasks.length;

    let completed = tasks.filter(
        task => task.completed === true
    ).length;

    let pending = total - completed;

    // Display statistics
    document.getElementById("totalTasks").textContent = total;

    document.getElementById("pendingTasks").textContent = pending;

    document.getElementById("completedTasks").textContent = completed;
}

// Update dashboard when page loads
document.addEventListener("DOMContentLoaded", updateDashboard);
