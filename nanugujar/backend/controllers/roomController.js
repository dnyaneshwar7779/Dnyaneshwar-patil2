import Room from '../models/Room.js';
import Hotel from '../models/Hotel.js';

// @desc    Create a room
// @route   POST /api/rooms
// @access  Private/Admin
export const createRoom = async (req, res) => {
     try {
         const { hotelId, type, price, capacity_adults, capacity_children, count } = req.body;
         
         const hotel = await Hotel.findByPk(hotelId);
         if (!hotel) return res.status(404).json({ message: 'Hotel not found' });

         if (req.admin.role !== 'SUPERADMIN' && hotel.managerId !== req.admin.id) {
            return res.status(403).json({ message: 'Not authorized to add rooms to this hotel' });
         }

         const room = await Room.create({
             hotelId, type, price, capacity_adults, capacity_children, count
         });
         res.status(201).json(room);
     } catch(error) {
         res.status(500).json({ message: error.message });
     }
};

// @desc    Update room details or toggle availability
// @route   PUT /api/rooms/:id
// @access  Private/Admin
export const updateRoom = async (req, res) => {
    try {
        const room = await Room.findByPk(req.params.id, { include: { model: Hotel, as: 'hotel' }});
        if (!room) return res.status(404).json({ message: 'Room not found' });

        if (req.admin.role !== 'SUPERADMIN' && room.hotel.managerId !== req.admin.id) {
             return res.status(403).json({ message: 'Not authorized to update this room' });
        }

        room.price = req.body.price !== undefined ? req.body.price : room.price;
        room.count = req.body.count !== undefined ? req.body.count : room.count;
        room.isAvailable = req.body.isAvailable !== undefined ? req.body.isAvailable : room.isAvailable;

        const updatedRoom = await room.save();
        res.json(updatedRoom);
    } catch(error) {
        res.status(500).json({ message: error.message });
    }
}
