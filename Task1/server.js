const express = require("express");

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// View Engine
app.set("view engine", "ejs");

// Home Page
app.get("/", (req, res) => {
    res.render("index");
});

// Handle Form Submission
app.post("/submit", (req, res) => {

    const { name, email, age } = req.body;

    res.render("result", {
        name,
        email,
        age
    });

});

// Start Server
app.listen(3000, () => {
    console.log(`Server running at http://localhost:3000`);
});