import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Admin from '../models/Admin.js';

export const protectUser = async (req, res, next) => {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET_USER);
            req.user = await User.findByPk(decoded.id, { attributes: { exclude: ['password'] } });
            next();
        } catch (error) {
            console.error(error);
            res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }
    if (!token) {
        res.status(401).json({ message: 'Not authorized, no token' });
    }
};

export const protectAdmin = async (req, res, next) => {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET_ADMIN);
            req.admin = await Admin.findByPk(decoded.id, { attributes: { exclude: ['password'] } });
            next();
        } catch (error) {
            console.error(error);
            res.status(401).json({ message: 'Not authorized as admin, token failed' });
        }
    }
    if (!token) {
        res.status(401).json({ message: 'Not authorized as admin, no token' });
    }
};
