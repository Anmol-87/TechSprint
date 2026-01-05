const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

// ✅ Updated file: activities2.json
const dataPath = path.join(__dirname, '../data/activities.json');

router.post('/waste/add', (req, res) => {
    const { name, category, weight, address, pincode } = req.body;

    // Read existing activities
    let activities2 = [];
    if (fs.existsSync(dataPath)) {
        const raw = fs.readFileSync(dataPath, 'utf-8');
        if (raw.trim()) activities2 = JSON.parse(raw);
    }

    // Generate new ID (serial number)
    const newId = activities2.length > 0 ? activities2[activities2.length - 1].id + 1 : 1;

    // Create new activity
    const newActivity = {
        id: newId,
        name: name || 'Unknown',
        category: category || 'Unknown',
        weight: weight ? weight.toString() : 'N/A',
        address: address || 'N/A',
        pincode: pincode || 'N/A',
        time: new Date().toISOString(),
        status: 'Pending'
    };

    // Save
    activities2.push(newActivity);
    fs.writeFileSync(dataPath, JSON.stringify(activities2, null, 2));

    // Redirect to dashboard or wherever needed
    res.redirect('/dashboard?added=true');
});

module.exports = router;