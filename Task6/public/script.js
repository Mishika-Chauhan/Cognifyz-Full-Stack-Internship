// Register User
const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        const response = await fetch("/api/register", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name,
                email,
                password
            })

        });

        const data = await response.json();

        showMessage(data.message, response.ok ? "success" : "danger");

        if (response.ok) {

            registerForm.reset();

            setTimeout(() => {

                window.location.href = "login.html";

            }, 1500);

        }

    });

}


// Login User
const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        const response = await fetch("/api/login", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                email,
                password
            })

        });

        const data = await response.json();

        if (response.ok) {

            localStorage.setItem("token", data.token);

            showMessage("Login Successful!", "success");

            setTimeout(() => {

                window.location.href = "dashboard.html";

            }, 1500);

        }

        else {

            showMessage(data.message, "danger");

        }

    });

}


// Load Dashboard
const profile = document.getElementById("profile");

if (profile) {

    loadProfile();

}

async function loadProfile() {

    const token = localStorage.getItem("token");

    if (!token) {

        window.location.href = "login.html";

        return;

    }

    const response = await fetch("/api/profile", {

        headers: {
            Authorization: token
        }

    });

    if (!response.ok) {

        localStorage.removeItem("token");

        window.location.href = "login.html";

        return;

    }

    const user = await response.json();

    profile.innerHTML = `

        <h4>${user.name}</h4>

        <p><strong>Email:</strong> ${user.email}</p>

    `;

}


// Logout
function logout() {

    localStorage.removeItem("token");

    window.location.href = "login.html";

}


// Show Message
function showMessage(text, type) {

    const message = document.getElementById("message");

    if (!message) return;

    message.innerHTML = `

        <div class="alert alert-${type}">

            ${text}

        </div>

    `;

    setTimeout(() => {

        message.innerHTML = "";

    }, 3000);

}