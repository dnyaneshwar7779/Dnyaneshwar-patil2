import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';
import User from './User.js';
import Hotel from './Hotel.js';
import Room from './Room.js';

const Booking = sequelize.define('Booking', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    userId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: User,
            key: 'id'
        }
    },
    hotelId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: Hotel,
            key: 'id'
        }
    },
    roomId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
             model: Room,
             key: 'id'
        }
    },
    checkIn: {
        type: DataTypes.DATEONLY,
        allowNull: false,
    },
    checkOut: {
        type: DataTypes.DATEONLY,
        allowNull: false,
    },
    adults: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    children: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    amount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
    status: {
        type: DataTypes.ENUM('CONFIRMED', 'CANCEL_REQUEST', 'CANCELLED'),
        defaultValue: 'CONFIRMED'
    },
    paymentStatus: {
        type: DataTypes.ENUM('PENDING', 'COMPLETED', 'REFUNDED'),
        defaultValue: 'PENDING'
    }
}, {
    timestamps: true
});

Booking.belongsTo(User, { foreignKey: 'userId', as: 'user' });
User.hasMany(Booking, { foreignKey: 'userId', as: 'bookings' });

Booking.belongsTo(Hotel, { foreignKey: 'hotelId', as: 'hotel' });
Booking.belongsTo(Room, { foreignKey: 'roomId', as: 'room' });
Hotel.hasMany(Booking, { foreignKey: 'hotelId', as: 'hotelBookings' });

export default Booking;
