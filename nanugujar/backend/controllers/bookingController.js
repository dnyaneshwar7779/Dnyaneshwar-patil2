import Booking from '../models/Booking.js';
import Room from '../models/Room.js';
import Hotel from '../models/Hotel.js';
import CarRental from '../models/CarRental.js';
import User from '../models/User.js';

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private/User
export const createBooking = async (req, res) => {
     try {
         const { hotelId, roomId, checkIn, checkOut, adults, children, amount } = req.body;
         
         const room = await Room.findByPk(roomId);
         if (!room || !room.isAvailable || room.count < 1) {
             return res.status(400).json({ message: 'Room is not available' });
         }

         const booking = await Booking.create({
             userId: req.user.id,
             hotelId, roomId, checkIn, checkOut, adults, children, amount,
             status: 'CONFIRMED', paymentStatus: 'COMPLETED' // Simplified for project
         });

         // Reduce available room count
         room.count -= 1;
         if (room.count === 0) room.isAvailable = false;
         await room.save();

         res.status(201).json(booking);
     } catch (error) {
         res.status(500).json({ message: error.message });
     }
};

// @desc    Get user bookings
// @route   GET /api/bookings/mybookings
// @access  Private/User
export const getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.findAll({
             where: { userId: req.user.id },
             include: [
                 { model: Hotel, as: 'hotel', attributes: ['name', 'location'] },
                 { model: Room, as: 'room', attributes: ['type'] },
                 { model: CarRental, as: 'carRental' }
             ]
        });
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Request Cancellation
// @route   PUT /api/bookings/:id/cancel-request
// @access  Private/User
export const requestCancellation = async (req, res) => {
    try {
        const booking = await Booking.findOne({ where: { id: req.params.id, userId: req.user.id }});
        if (!booking) return res.status(404).json({ message: 'Booking not found' });
        
        if (booking.status === 'CANCELLED') {
             return res.status(400).json({ message: 'Already cancelled' });
        }

        booking.status = 'CANCEL_REQUEST';
        await booking.save();
        res.json(booking);
    } catch(error) {
        res.status(500).json({ message: error.message });
    }
};

// --- ADMIN CONTROLLERS ---

// @desc    Approve Cancellation
// @route   PUT /api/bookings/:id/approve-cancel
// @access  Private/Admin
export const approveCancellation = async (req, res) => {
     try {
         const booking = await Booking.findByPk(req.params.id, { include: { model: Room, as: 'room' } });
         if (!booking) return res.status(404).json({ message: 'Booking not found' });

         if (booking.status !== 'CANCEL_REQUEST') {
              return res.status(400).json({ message: 'No cancel request pending' });
         }

         // Update booking
         booking.status = 'CANCELLED';
         booking.paymentStatus = 'REFUNDED';
         await booking.save();

         // Restore room availability
         const room = booking.room;
         room.count += 1;
         room.isAvailable = true;
         await room.save();

         res.json({ message: 'Cancellation approved and space restored' });
     } catch(error) {
          res.status(500).json({ message: error.message });
     }
};

// @desc    Get all bookings for admin
// @route   GET /api/bookings
// @access  Private/Admin
export const getAllBookings = async (req, res) => {
    try {
        let whereCondition = {};
        if (req.admin.role === 'MANAGER') {
            whereCondition.hotelId = req.admin.hotelId;
        }

        const bookings = await Booking.findAll({
            where: whereCondition,
            include: [
                { model: Hotel, as: 'hotel', attributes: ['name'] },
                { model: User, as: 'user', attributes: ['name', 'email'] }
            ]
        });
        res.json(bookings);
    } catch(error) {
        res.status(500).json({ message: error.message });
    }
};
