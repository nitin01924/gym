const express = require('express');
const path = require('path');
const contactRouter = require('./routes/contact');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use(express.static(path.join(__dirname, '../public')));

// API routes
app.use('/api/contact', contactRouter);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
