import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Explicitly load .env from the current directory
const result = dotenv.config({ path: path.join(__dirname, '.env') });

if (result.error) {
    console.error('Error loading .env file:', result.error);
} else {
    console.log('.env loaded successfully. Variables:', Object.keys(result.parsed));
}

// Routes imports
import authRoutes from './routes/authRoutes.js';
import analysisRoutes from './routes/analysisRoutes.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/analysis', analysisRoutes);

app.get('/', (req, res) => {
    res.send('Lumina Skincare API is running...');
});

// Database connection
const uri = process.env.MONGODB_URI;

if (!uri) {
    console.error('CRITICAL: MONGODB_URI is not defined in environment variables!');
} else {
    console.log('Connecting to MongoDB Atlas...');
    mongoose.connect(uri)
        .then(() => console.log('Successfully connected to MongoDB Cluster'))
        .catch((err) => {
            console.error('MONGODB CONNECTION ERROR:', err.message);
            if (err.message.includes('SSL') || err.message.includes('alert')) {
                console.error('SECURITY ALERT: Connection was rejected. Please verify your IP is whitelisted in Atlas (Network Access -> 0.0.0.0/0).');
            }
        });
}

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
