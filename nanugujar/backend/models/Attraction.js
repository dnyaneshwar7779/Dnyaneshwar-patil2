import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Attraction = sequelize.define('Attraction', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    location: { // E.g., 'Agra'
        type: DataTypes.STRING,
        allowNull: false,
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    nearest_hotels: {
        type: DataTypes.JSON, // Array of Hotel IDs or structured data
        defaultValue: [],
    },
    images: {
        type: DataTypes.JSON,
        defaultValue: [],
    }
}, {
    timestamps: true
});

export default Attraction;
