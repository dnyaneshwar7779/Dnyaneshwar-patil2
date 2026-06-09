import Attraction from '../models/Attraction.js';

// @desc    Get all attractions (search by location)
// @route   GET /api/attractions
// @access  Public
export const getAttractions = async (req, res) => {
    try {
        const { location } = req.query;
        let whereCondition = {};
        
        if (location) {
            whereCondition.location = location;
        }

        const attractions = await Attraction.findAll({ where: whereCondition });
        res.json(attractions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create an attraction
// @route   POST /api/attractions
// @access  Private/Admin
export const createAttraction = async (req, res) => {
    try {
        const { name, location, description, nearest_hotels, images } = req.body;
        
        if (req.admin.role !== 'SUPERADMIN') {
             return res.status(403).json({ message: 'Only SuperAdmin can add attractions' });
        }

        const attraction = await Attraction.create({
            name, location, description, nearest_hotels, images
        });
        
        res.status(201).json(attraction);
    } catch (error) {
         res.status(500).json({ message: error.message });
    }
};

// @desc    Delete an attraction
// @route   DELETE /api/attractions/:id
// @access  Private/Admin
export const deleteAttraction = async (req, res) => {
    try {
        if (req.admin.role !== 'SUPERADMIN') {
            return res.status(403).json({ message: 'Only SuperAdmin can delete attractions' });
        }

        const attraction = await Attraction.findByPk(req.params.id);
        if (!attraction) {
            return res.status(404).json({ message: 'Attraction not found' });
        }

        await attraction.destroy();
        res.json({ message: 'Attraction removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
