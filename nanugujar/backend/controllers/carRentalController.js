import CarRental from '../models/CarRental.js';
import Booking from '../models/Booking.js';

// @desc    Book a car rental
// @route   POST /api/car-rentals
// @access  Private/User
export const createCarRental = async (req, res) => {
    try {
        const { bookingId, pickupLocation, pickupDate, pickupTime, dropoffLocation, dropoffDate, dropoffTime, carType } = req.body;

        // Verify the user actually owns the booking they're attaching the car to
        const booking = await Booking.findOne({ where: { id: bookingId, userId: req.user.id }});
        if (!booking) {
             return res.status(404).json({ message: 'Related hotel booking not found' });
        }

        const carRental = await CarRental.create({
            userId: req.user.id,
            bookingId, pickupLocation, pickupDate, pickupTime, dropoffLocation, dropoffDate, dropoffTime, carType
        });
        res.status(201).json(carRental);
    } catch(error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all car rentals for admin visualization
// @route   GET /api/car-rentals
// @access  Private/Admin
export const getAllCarRentals = async (req, res) => {
    try {
        const rentals = await CarRental.findAll({
            include: [
                { model: Booking, as: 'hotelBooking' }
            ]
        });
        res.json(rentals);
    } catch (error) {
         res.status(500).json({ message: error.message });
    }
};
