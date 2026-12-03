const express = require("express");

const app = express();


// Middleware
app.use(express.json());
app.use(express.static("public"));

// Temporary Storage
let users = [];

// GET - Fetch All Users
app.get("/api/users", (req, res) => {
    res.json(users);
});

// POST - Add User
app.post("/api/users", (req, res) => {

    const { name, email } = req.body;

    const user = {
        id: Date.now(),
        name,
        email
    };

    users.push(user);

    res.json({
        message: "User Added Successfully",
        users
    });

});

// PUT - Update User
app.put("/api/users/:id", (req, res) => {

    const id = Number(req.params.id);

    const { name, email } = req.body;

    const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({
            message: "User Not Found"
        });
    }

    user.name = name;
    user.email = email;

    res.json({
        message: "User Updated Successfully"
    });

});

// DELETE - Delete User
app.delete("/api/users/:id", (req, res) => {

    const id = Number(req.params.id);

    users = users.filter(user => user.id !== id);

    res.json({
        message: "User Deleted Successfully"
    });

});

// Start Server
app.listen(3000, () => {
    console.log(`Server running on http://localhost:3000`);
});