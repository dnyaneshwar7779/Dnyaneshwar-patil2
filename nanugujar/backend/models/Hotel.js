import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';
import Admin from './Admin.js';

const Hotel = sequelize.define('Hotel', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    location: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    address: {
        type: DataTypes.TEXT,
        allowNull: false,
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    images: {
        type: DataTypes.JSON, // Array of URLs
        defaultValue: [],
    },
    managerId: {
        type: DataTypes.UUID,
        allowNull: true,
        references: {
            model: Admin,
            key: 'id'
        }
    }
}, {
    timestamps: true
});

Hotel.belongsTo(Admin, { foreignKey: 'managerId', as: 'manager' });
Admin.hasMany(Hotel, { foreignKey: 'managerId', as: 'managedHotels' });

export default Hotel;
