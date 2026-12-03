const express = require("express");

const app = express();

// Temporary Storage
let users = [];

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// View Engine
app.set("view engine", "ejs");

// Home Page
app.get("/", (req, res) => {
    res.render("index");
});

// Form Submission
app.post("/submit", (req, res) => {

    const { name, email, age, password, gender, course, message } = req.body;

    // Server-side Validation
    if (name.length < 3) {
        return res.render("error", {
            message: "Name must contain at least 3 characters."
        });
    }

    if (!email.includes("@")) {
        return res.render("error", {
            message: "Please enter a valid email."
        });
    }

    if (age < 18) {
        return res.render("error", {
            message: "Age must be 18 or above."
        });
    }

    if (password.length < 6) {
        return res.render("error", {
            message: "Password must be at least 6 characters."
        });
    }

    // Store Data Temporarily
    users.push({
        name,
        email,
        age,
        gender,
        course,
        message
    });

    res.render("success", {
        user: {
            name,
            email,
            age,
            gender,
            course,
            message
        }
    });

});

// Start Server
app.listen(3000, () => {
    console.log(`Server running on http://localhost:3000`);
});