import Admin from '../models/Admin.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET_ADMIN, {
        expiresIn: '30d',
    });
};

export const registerAdmin = async (req, res) => {
    try {
        // A real system would likely restrict this or use an invite system.
        // For project demonstration we allow it, or manually seed it.
        const { name, email, password, role, hotelId } = req.body;

        const adminExists = await Admin.findOne({ where: { email } });
        if (adminExists) {
            return res.status(400).json({ message: 'Admin already exists' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const admin = await Admin.create({
            name,
            email,
            password: hashedPassword,
            role: role || 'MANAGER',
            hotelId: hotelId || null
        });

        res.status(201).json({
            _id: admin.id,
            name: admin.name,
            email: admin.email,
            role: admin.role,
            hotelId: admin.hotelId,
            token: generateToken(admin.id),
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const loginAdmin = async (req, res) => {
    try {
        const { email, password } = req.body;
        const admin = await Admin.findOne({ where: { email } });

        if (admin && (await bcrypt.compare(password, admin.password))) {
            res.json({
                _id: admin.id,
                name: admin.name,
                email: admin.email,
                role: admin.role,
                hotelId: admin.hotelId,
                token: generateToken(admin.id),
            });
        } else {
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getAdminProfile = async (req, res) => {
     try {
        const admin = await Admin.findByPk(req.admin.id, { attributes: { exclude: ['password'] } });
        if (admin) {
            res.json(admin);
        } else {
            res.status(404).json({ message: 'Admin not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
