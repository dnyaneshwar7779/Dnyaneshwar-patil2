import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Admin = sequelize.define('Admin', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true,
        }
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    role: {
        type: DataTypes.ENUM('SUPERADMIN', 'MANAGER'),
        defaultValue: 'MANAGER',
        allowNull: false
    },
    hotelId: {
        type: DataTypes.UUID, // Only set if role is MANAGER
        allowNull: true,
    }
}, {
    timestamps: true
});

export default Admin;
