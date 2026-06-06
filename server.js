const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/health-diagnosis';
mongoose.connect(MONGODB_URI)
.then(() => console.log('✅ MongoDB Connected'))
.catch(err => console.error('❌ MongoDB Connection Error:', err));

// Schemas
const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    createdAt: { type: Date, default: Date.now }
});

const predictionSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    userName: { type: String, required: true },
    userEmail: { type: String, required: true },
    symptoms: { type: [Number], required: true },
    prediction: { type: Number, required: true },
    result: { type: String, required: true },
    confidence: { type: Number },
    hasProblem: { type: Boolean, required: true },
    createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);
const Prediction = mongoose.model('Prediction', predictionSchema);

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Middleware: Verify Token
const verifyToken = (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1];
    
    if (!token) {
        return res.status(401).json({ error: 'Access denied. No token provided.' });
    }
    
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        res.status(400).json({ error: 'Invalid token.' });
    }
};

// Middleware: Verify Admin
const verifyAdmin = (req, res, next) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Access denied. Admin only.' });
    }
    next();
};

// Routes

// Health Check
app.get('/', (req, res) => {
    res.json({ 
        message: 'Health Diagnosis API Running',
        endpoints: {
            '/api/register': 'POST - Register user',
            '/api/login': 'POST - Login',
            '/api/predict': 'POST - Make prediction',
            '/api/admin/dashboard': 'GET - Admin dashboard data'
        }
    });
});

// Register
app.post('/api/register', async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        
        // Validation
        if (!name || !email || !password) {
            return res.status(400).json({ error: 'All fields are required' });
        }
        
        // Check if user exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: 'Email already registered' });
        }
        
        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Create user
        const user = new User({
            name,
            email,
            password: hashedPassword,
            role: role || 'user'
        });
        
        await user.save();
        
        res.status(201).json({ 
            success: true,
            message: 'User registered successfully',
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Login
app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // Validation
        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }
        
        // Find user
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ error: 'Invalid email or password' });
        }
        
        // Check password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(400).json({ error: 'Invalid email or password' });
        }
        
        // Generate token
        const token = jwt.sign(
            { userId: user._id, email: user.email, role: user.role },
            JWT_SECRET,
            { expiresIn: '24h' }
        );
        
        res.json({
            success: true,
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Predict (Protected Route)
app.post('/api/predict', verifyToken, async (req, res) => {
    try {
        const { features } = req.body;
        
        if (!features || !Array.isArray(features)) {
            return res.status(400).json({ error: 'Invalid features data' });
        }
        
        // Call Flask API
        const FLASK_API_URL = process.env.FLASK_API_URL || 'http://localhost:5000/predict';
        
        const flaskResponse = await axios.post(FLASK_API_URL, {
            features: features
        });
        
        const { prediction, result, confidence } = flaskResponse.data;
        
        // Get user details
        const user = await User.findById(req.user.userId);
        
        // Save prediction to database
        const predictionRecord = new Prediction({
            userId: req.user.userId,
            userName: user.name,
            userEmail: user.email,
            symptoms: features,
            prediction: prediction,
            result: result,
            confidence: confidence,
            hasProblem: prediction === 1
        });
        
        await predictionRecord.save();
        
        res.json({
            success: true,
            prediction: prediction,
            result: result,
            confidence: confidence,
            message: 'Prediction completed and saved successfully'
        });
        
    } catch (error) {
        console.error('Prediction Error:', error.message);
        res.status(500).json({ 
            error: 'Prediction failed',
            details: error.response?.data || error.message 
        });
    }
});

// Get User's Predictions
app.get('/api/user/predictions', verifyToken, async (req, res) => {
    try {
        const predictions = await Prediction.find({ userId: req.user.userId })
            .sort({ createdAt: -1 });
        
        res.json({
            success: true,
            predictions: predictions
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Admin Dashboard Data
app.get('/api/admin/dashboard', verifyToken, verifyAdmin, async (req, res) => {
    try {
        // Get all predictions
        const allPredictions = await Prediction.find().sort({ createdAt: -1 });
        
        // Problem patients
        const problemPatients = allPredictions.filter(p => p.hasProblem);
        
        // Non-problem patients
        const nonProblemPatients = allPredictions.filter(p => !p.hasProblem);
        
        // Statistics
        const totalUsers = await User.countDocuments({ role: 'user' });
        const totalPredictions = allPredictions.length;
        const totalProblemCases = problemPatients.length;
        const totalNonProblemCases = nonProblemPatients.length;
        
        // Graph data - predictions over time
        const predictionsByDate = {};
        allPredictions.forEach(pred => {
            const date = pred.createdAt.toISOString().split('T')[0];
            if (!predictionsByDate[date]) {
                predictionsByDate[date] = { problem: 0, nonProblem: 0 };
            }
            if (pred.hasProblem) {
                predictionsByDate[date].problem++;
            } else {
                predictionsByDate[date].nonProblem++;
            }
        });
        
        const graphData = Object.keys(predictionsByDate).map(date => ({
            date,
            problem: predictionsByDate[date].problem,
            nonProblem: predictionsByDate[date].nonProblem
        }));
        
        res.json({
            success: true,
            statistics: {
                totalUsers,
                totalPredictions,
                totalProblemCases,
                totalNonProblemCases,
                problemPercentage: totalPredictions > 0 ? (totalProblemCases / totalPredictions) * 100 : 0
            },
            problemPatients,
            nonProblemPatients,
            graphData
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get All Users (Admin)
app.get('/api/admin/users', verifyToken, verifyAdmin, async (req, res) => {
    try {
        const users = await User.find({ role: 'user' }).select('-password');
        res.json({
            success: true,
            users
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
