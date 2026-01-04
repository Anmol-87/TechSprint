const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../data/activities.json');

router.post('/waste/add', (req, res) => {
    let activities = [];
    if (fs.existsSync(dataPath)) {
        activities = JSON.parse(fs.readFileSync(dataPath));
    }
const newActivity = {
    name: name || 'Unknown',
    category: category || 'Unknown',
    weight: weight || 'N/A',
    address: address || 'N/A',
    pincode: pincode || 'N/A',
    time: new Date().toLocaleString()
};
   
    activities.push(newActivity);
    fs.writeFileSync(dataPath, JSON.stringify(activities, null, 2));

    res.redirect('/');
});

module.exports = router;