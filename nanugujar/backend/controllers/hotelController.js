import Hotel from '../models/Hotel.js';
import Room from '../models/Room.js';

// @desc    Fetch all hotels
// @route   GET /api/hotels
// @access  Public
export const getHotels = async (req, res) => {
    try {
        const { location } = req.query;
        let whereCondition = {};
        
        if (location) {
            whereCondition.location = location;
        }

        const hotels = await Hotel.findAll({ where: whereCondition });
        res.json(hotels);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Fetch single hotel with rooms
// @route   GET /api/hotels/:id
// @access  Public
export const getHotelById = async (req, res) => {
    try {
        const hotel = await Hotel.findByPk(req.params.id, {
            include: [{ model: Room, as: 'rooms', where: { isAvailable: true }, required: false }]
        });

        if (hotel) {
            res.json(hotel);
        } else {
            res.status(404).json({ message: 'Hotel not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a hotel
// @route   POST /api/hotels
// @access  Private/Admin
export const createHotel = async (req, res) => {
    try {
        const { name, location, address, description, images } = req.body;

        const hotel = await Hotel.create({
            name,
            location,
            address,
            description,
            images,
            managerId: req.admin.id // Link the admin who created it
        });

        res.status(201).json(hotel);
    } catch (error) {
         res.status(500).json({ message: error.message });
    }
};

// @desc    Update a hotel
// @route   PUT /api/hotels/:id
// @access  Private/Admin/Manager
export const updateHotel = async (req, res) => {
    try {
        const hotel = await Hotel.findByPk(req.params.id);

        if (hotel) {
            // Check if admin is SUPERADMIN or the manager of this specific hotel
            if (req.admin.role !== 'SUPERADMIN' && hotel.managerId !== req.admin.id) {
                 return res.status(403).json({ message: 'Not authorized to update this hotel' });
            }

            hotel.name = req.body.name || hotel.name;
            hotel.location = req.body.location || hotel.location;
            hotel.address = req.body.address || hotel.address;
            hotel.description = req.body.description || hotel.description;
            hotel.images = req.body.images || hotel.images;

            const updatedHotel = await hotel.save();
             res.json(updatedHotel);
        } else {
            res.status(404).json({ message: 'Hotel not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
