import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';
import Hotel from './Hotel.js';

const Room = sequelize.define('Room', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    hotelId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: Hotel,
            key: 'id'
        }
    },
    type: { // e.g., Deluxe, Suite, Standard
        type: DataTypes.STRING,
        allowNull: false,
    },
    price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
    capacity_adults: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 2,
    },
    capacity_children: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
    },
    count: { // Total physical rooms of this type
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
    },
    isAvailable: { // Quick toggle by manager
        type: DataTypes.BOOLEAN,
        defaultValue: true,
    }
}, {
    timestamps: true
});

Room.belongsTo(Hotel, { foreignKey: 'hotelId', as: 'hotel' });
Hotel.hasMany(Room, { foreignKey: 'hotelId', as: 'rooms' });

export default Room;
