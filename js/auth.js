const USERS_KEY = "sweetUsers";
const SESSION_KEY = "sweetCurrentUser";

// Get registered users
function getUsers() {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
}

// Show / Hide password
document.querySelectorAll(".toggle-password").forEach(button => {
    button.addEventListener("click", () => {
        const input = document.getElementById(button.dataset.target);

        if (input.type === "password") {
            input.type = "text";
            button.textContent = "Hide";
        } else {
            input.type = "password";
            button.textContent = "Show";
        }
    });
});

// Registration
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const name = document.getElementById("fullName").value.trim();
        const email = document.getElementById("registerEmail").value.trim().toLowerCase();
        const mobile = document.getElementById("mobile").value.trim();
        const password = document.getElementById("registerPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const message = document.getElementById("registerMessage");

        if (password.length < 8) {
            message.textContent = "Password must contain at least 8 characters.";
            return;
        }

        if (password !== confirmPassword) {
            message.textContent = "Passwords do not match!";
            return;
        }

        const users = getUsers();

        const existingUser = users.find(user => user.email === email);

        if (existingUser) {
            message.textContent = "Email already registered!";
            return;
        }

        const newUser = {
            id: Date.now(),
            name,
            email,
            mobile,
            password
        };

        users.push(newUser);

        localStorage.setItem(USERS_KEY, JSON.stringify(users));

        message.textContent = "Registration successful! Please login.";

        registerForm.reset();

        setTimeout(() => {
            window.location.href = "login.html";
        }, 1200);
    });
}

// Login
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;
        const message = document.getElementById("loginMessage");

        const users = getUsers();

        const user = users.find(
            u => u.email === email && u.password === password
        );

        if (!user) {
            message.textContent = "Invalid email or password!";
            return;
        }

        const session = {
            id: user.id,
            name: user.name,
            email: user.email
        };

        localStorage.setItem(SESSION_KEY, JSON.stringify(session));

        message.textContent = "Login successful!";

        setTimeout(() => {
            window.location.href = "index.html";
        }, 1000);
    });
}