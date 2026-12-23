function updateProgress() {

    const tasks = JSON.parse(
        localStorage.getItem("studentTasks") || "[]"
    );

    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed === true
    ).length;

    const pending = total - completed;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("total").textContent = total;

    document.getElementById("completed").textContent = completed;

    document.getElementById("pending").textContent = pending;

    document.getElementById("percentage").textContent =
        percentage + "%";

    document.getElementById("progressFill").style.width =
        percentage + "%";

    let message = "Start completing your tasks!";

    if (percentage === 100 && total > 0) {
        message = "Excellent! You completed all your tasks!";
    } else if (percentage >= 75) {
        message = "Amazing work! You are almost there!";
    } else if (percentage >= 40) {
        message = "Good progress! Keep going!";
    } else if (percentage > 0) {
        message = "Great start! Keep working towards your goals!";
    }

    document.getElementById("message").textContent = message;
}

document.addEventListener("DOMContentLoaded", updateProgress);
