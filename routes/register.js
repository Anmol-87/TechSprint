const express = require('express');
const multer = require('multer');
const fs = require('fs');
const path = require('path');

const register = express.Router();
const dataPath = path.join(__dirname, '../data/recyclers.json');

// Multer for photo uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'public/uploads'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

// Load recyclers from JSON
let recyclers = [];
if (fs.existsSync(dataPath)) {
  const raw = fs.readFileSync(dataPath);
  recyclers = JSON.parse(raw);
}

// GET register page
register.get('/register', (req, res) => res.render('register'));

// POST registration
register.post('/register', upload.single('photo'), (req, res) => {
  const { name, email, phone, password, address, landmark, pincode, wasteTypes, shopName, price } = req.body;

  const wastes = Array.isArray(wasteTypes) ? wasteTypes : [wasteTypes];

  const newRecycler = {
    name,
    email,
    phone,
    address,
    landmark,
    pincode,
    shopName,
    wasteTypes: wastes,
    price,
    photo: req.file ? `/uploads/${req.file.filename}` : '/images/Gemini_Generated_Image_p32sgrp32sgrp32s.png',
    createdAt: Date.now()
  };

  recyclers.push(newRecycler);

  // Save to JSON
  fs.writeFileSync(dataPath, JSON.stringify(recyclers, null, 2));

  console.log('Registered recycler:', newRecycler);

  // Show alert and redirect to search
  res.send(`
    <script>
      alert('Registration Successful!');
     window.location.href = '/dashboard2?name=${encodeURIComponent(name)}';
    </script>
  `);
});

module.exports = register;