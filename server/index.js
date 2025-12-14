const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Load mock data
let mockData = {};
try {
    mockData = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'mockData.json'), 'utf-8'));
    console.log('✅ Mock data loaded successfully');
} catch (error) {
    console.error('Error loading mock data:', error);
}

// API Routes - Mock Data Mode
app.get('/api/properties', (req, res) => {
    try {
        res.json(mockData.properties || []);
    } catch (error) {
        res.status(500).json({ message: 'Error loading properties' });
    }
});

app.get('/api/properties/:id', (req, res) => {
    try {
        const property = mockData.properties.find(p => p._id === req.params.id);
        if (property) {
            res.json(property);
        } else {
            res.status(404).json({ message: 'Property not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error loading property' });
    }
});

// Mock auth routes
app.post('/api/auth/register', (req, res) => {
    res.status(201).json({
        _id: '123',
        name: req.body.name,
        email: req.body.email,
        role: req.body.role,
        token: 'mock_token_123'
    });
});

app.post('/api/auth/login', (req, res) => {
    const user = mockData.users.find(u => u.email === req.body.email);
    if (user) {
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: 'mock_token_123'
        });
    } else {
        res.status(401).json({ message: 'Invalid credentials' });
    }
});

// Root route
app.get('/', (req, res) => {
    res.json({
        message: 'NestHunt API Server',
        mode: 'Mock Data Mode (No Database Required)',
        status: 'Running',
        properties: mockData.properties?.length || 0
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`\n🚀 Server running on port ${PORT}`);
    console.log(`📊 Mock Data Mode: ${mockData.properties?.length || 0} properties available`);
    console.log(`🌐 Visit: http://localhost:${PORT}\n`);
});
