const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path'); // Absolute paths ke liye import kiya

require('dotenv').config();

const authRoutes = require('./routes/authRoutes');

const app = express();

// MIDDLEWARE
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Frontend ports (3000 aur 3001) dono ko block hone se bachane ke liye CORS setup
app.use(cors({
    origin: ["http://localhost:3000", "http://localhost:3001"],
    credentials: true
}));

// STATIC DIRECTORY SETUP (Taaki browser direct URL se photo access kar sake)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ROUTES
app.use('/api/auth', authRoutes);

// DATABASE CONNECTION
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log('✅ MongoDB Connected Successfully');
})
.catch((err) => {
    console.error('❌ MongoDB Connection Error:', err);
});

// SERVER INSTANCE
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Auth Service Running on standard port: ${PORT}`);
});