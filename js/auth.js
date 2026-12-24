
function register() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim().toLowerCase();
    let password = document.getElementById("password").value;

    if (!name || !email || !password) {
        alert("Please fill all fields");
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Please enter a valid email address");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.find(user => user.email.toLowerCase() === email)) {
        alert("Account already exists. Please login.");
        return;
    }

    users.push({ name, email, password });

    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration successful!");
    window.location.href = "login.html";
}


function login() {
    let email = document.getElementById("email").value.trim().toLowerCase();
    let password = document.getElementById("password").value;

    if (!email || !password) {
        alert("Please enter email and password");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let user = users.find(
        user => user.email.toLowerCase() === email &&
                user.password === password
    );

    if (user) {
        localStorage.setItem("loggedInUser", JSON.stringify(user));

        alert("Login successful!");
        window.location.href = "tasks.html";
    } else {
        alert("Invalid email or password");
    }
}


function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "login.html";
}
