import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { sequelize } from './config/database.js';

// Setup environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Main Route
import userRoutes from './routes/userRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import hotelRoutes from './routes/hotelRoutes.js';
import roomRoutes from './routes/roomRoutes.js';
import attractionRoutes from './routes/attractionRoutes.js';
import bookingRoutes from './routes/bookingRoutes.js';
import carRentalRoutes from './routes/carRentalRoutes.js';
import './models/index.js'; // Ensure models are registered for syncing

app.use('/api/users', userRoutes);
app.use('/api/admins', adminRoutes);
app.use('/api/hotels', hotelRoutes);
app.use('/api/rooms', roomRoutes);
app.use('/api/attractions', attractionRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/car-rentals', carRentalRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Hotel Booking API' });
});

// Sync Database and Start Server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await sequelize.authenticate();
        console.log('Database connection has been established successfully.');
        
        // Sync models
        await sequelize.sync({ force: false }); // Do not drop tables
        console.log('Database models synchronized.');

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });

    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
};

startServer();
