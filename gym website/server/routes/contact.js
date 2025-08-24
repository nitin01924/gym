const express = require('express');
const router = express.Router();

// POST /api/contact
router.post('/', (req, res) => {
    const { name, email, message } = req.body;
    // Here you would handle the form data (e.g., save to DB, send email)
    res.json({ success: true, message: 'Contact form submitted successfully!' });
});

module.exports = router;
