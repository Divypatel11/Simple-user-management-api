const express = require('express');
const app = express();
const PORT = 3000;

// Middleware 1: Built-in body parser to handle JSON data
app.use(express.json());

// Middleware 2: Custom Logging Middleware (Required for 5pts)
// This logs the method and URL of every request made to the API
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} request to ${req.url}`);
    next();
});

// Mock Database
let users = [
    { id: 1, name: "Alice Smith", email: "alice@example.com" },
    { id: 2, name: "Bob Jones", email: "bob@example.com" }
];

// --- CRUD ENDPOINTS (Required for 5pts) ---

// 1. GET: Fetch all users
app.get('/users', (req, res) => {
    res.status(200).json(users);
});

// 2. POST: Create a new user with VALIDATION (Required for 5pts)
app.post('/users', (req, res) => {
    const { name, email } = req.body;

    // Simple Validation Logic
    if (!name || !email) {
        return res.status(400).json({ error: "Name and Email are required." });
    }
    if (!email.includes('@')) {
        return res.status(400).json({ error: "Invalid email format." });
    }

    const newUser = {
        id: users.length + 1,
        name,
        email
    };

    users.push(newUser);
    res.status(201).json(newUser);
});

// 3. PUT: Update an existing user
app.put('/users/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const userIndex = users.findIndex(u => u.id === id);

    if (userIndex === -1) {
        return res.status(404).json({ error: "User not found." });
    }

    // Update logic
    users[userIndex] = { ...users[userIndex], ...req.body };
    res.json(users[userIndex]);
});

// 4. DELETE: Remove a user
app.delete('/users/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const userIndex = users.findIndex(u => u.id === id);

    if (userIndex === -1) {
        return res.status(404).json({ error: "User not found." });
    }

    users.splice(userIndex, 1);
    res.status(204).send(); // No content response
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
