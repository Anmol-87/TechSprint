// routes/login.js
const express = require('express');
const loginRouter = express.Router();

// GET Login page
loginRouter.get('/login', (req, res) => {
    res.render('login'); // renders views/login.ejs
});

// POST Login data
loginRouter.post('/login', (req, res) => {
    const { email, password } = req.body;

    // Example: simple authentication logic (replace with DB logic)
    // For testing, let's assume email: test@mail.com, password: 123456
    if(email === 'test@mail.com' && password === '123456') {
        // Login success: show alert and redirect to home
        res.send(`
            <script>
                alert("Login successful!");
                window.location.href = "/";
            </script>
        `);
    } else {
        // Login failed
        res.send(`
            <script>
                alert("Invalid email or password. Try again!");
                window.location.href = "/login";
            </script>
        `);
    }
});

module.exports = loginRouter;