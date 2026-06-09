import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';
import User from './User.js';
import Booking from './Booking.js';

const CarRental = sequelize.define('CarRental', {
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
    bookingId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
             model: Booking,
             key: 'id'
        }
    },
    pickupLocation: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    pickupDate: {
        type: DataTypes.DATEONLY,
        allowNull: false,
    },
    pickupTime: {
        type: DataTypes.TIME,
        allowNull: false,
    },
    dropoffLocation: {
         type: DataTypes.STRING,
         allowNull: false,
    },
    dropoffDate: {
        type: DataTypes.DATEONLY,
        allowNull: false,
    },
    dropoffTime: {
        type: DataTypes.TIME,
        allowNull: false,
    },
    carType: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    status: {
        type: DataTypes.ENUM('BOOKED', 'COMPLETED', 'CANCELLED'),
        defaultValue: 'BOOKED'
    }
}, {
    timestamps: true
});

CarRental.belongsTo(User, { foreignKey: 'userId', as: 'user' });
User.hasMany(CarRental, { foreignKey: 'userId', as: 'carRentals' });

CarRental.belongsTo(Booking, { foreignKey: 'bookingId', as: 'hotelBooking' });
Booking.hasOne(CarRental, { foreignKey: 'bookingId', as: 'carRental' });

export default CarRental;
