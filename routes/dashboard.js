const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();

// Parse JSON and form data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// EJS setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Path to JSON
const dataPath = path.join(__dirname, 'data/activities.json');

// ===== Helper: Read JSON =====
function getActivities() {
    if (fs.existsSync(dataPath)) {
        const raw = fs.readFileSync(dataPath, 'utf8');
        if (raw.trim().length > 0) {
            try {
                const arr = JSON.parse(raw);
                if (Array.isArray(arr)) return arr;
            } catch (err) {
                console.error("Error parsing JSON:", err);
            }
        }
    }
    return [];
}

// ===== Dashboard =====
app.get('/', (req, res) => {
    const activities = getActivities();
    res.render('dashboard', { username: 'Demo User', activities });
});

// ===== Add Waste Page =====
app.get('/add', (req, res) => {
    res.render('add', { success: false });
});

// ===== Add Waste Submission =====
app.post('/add', (req, res) => {
    const { name, category, weight, address, pincode } = req.body;

    // Read existing activities
    let activities = [];
    if (fs.existsSync(dataPath)) {
        const data = fs.readFileSync(dataPath, 'utf8');
        if (data.trim()) activities = JSON.parse(data);
    }

    // Add new activity
    const newActivity = {
        name,
        category,
        weight,
        address,
        pincode,
        time: new Date().toISOString()
    };
    activities.unshift(newActivity);

    // Save back to JSON
    fs.writeFileSync(dataPath, JSON.stringify(activities, null, 2));

    // Redirect to dashboard with a flag
    res.redirect('/?added=true');
});
// ===== Sell Page =====
app.get('/ai-demo', (req, res) => {
    res.render('aiDemo'); // if you have a sell.ejs
});


