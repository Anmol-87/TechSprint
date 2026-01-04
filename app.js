const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// ================= MIDDLEWARE =================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ================= VIEW ENGINE =================
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ================= STATIC FILES =================
app.use(express.static(path.join(__dirname, 'public')));

// ================= DATA FILE =================
const dataPath = path.join(__dirname, 'data', 'activities.json');

// ================= HELPERS =================
function readActivities() {
    if (fs.existsSync(dataPath)) {
        const raw = fs.readFileSync(dataPath, 'utf8');
        if (raw.trim()) {
            try {
                const data = JSON.parse(raw);
                if (Array.isArray(data)) return data;
            } catch (err) {
                console.error('JSON parse error:', err);
            }
        }
    }
    return [];
}

// ================= ROUTES =================

// Home page
app.get('/', (req, res) => {
    res.render('home');
});
//about page route
app.get('/about', (req, res) => {
  res.render('about', { username: 'Demo User' });
});

// Dashboard
app.get('/dashboard', (req, res) => {
    const activities = readActivities();
    res.render('dashboard', {
        username: 'Demo User',
        activities
    });
});

// Add Waste page
app.get('/add', (req, res) => {
    res.render('add', { success: false });
});

// Add Waste submission
app.post('/add', (req, res) => {
    const { name, category, weight, address, pincode } = req.body;
    const activities = readActivities();

    const newActivity = {
        name,
        category,
        weight,
        address,
        pincode,
        time: new Date().toISOString()
    };

    activities.unshift(newActivity);
    fs.writeFileSync(dataPath, JSON.stringify(activities, null, 2));

    // redirect so dashboard updates + alert works
    res.redirect('/dashboard?added=true');
});

// Sell page
app.get('/sell', (req, res) => {
    res.render('sell');
});

// ================= AUTH & OTHER ROUTES =================
const registerRouter = require('./routes/register');
app.use(registerRouter);

const loginRouter = require('./routes/login');
app.use(loginRouter);

const searchRouter = require('./routes/search');
app.use(searchRouter);

// ================= SERVER =================
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});