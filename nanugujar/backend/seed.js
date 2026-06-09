import bcrypt from 'bcrypt';
import { sequelize } from './config/database.js';
import Admin from './models/Admin.js';
import Hotel from './models/Hotel.js';
import Room from './models/Room.js';
import Attraction from './models/Attraction.js';
import User from './models/User.js';
import Booking from './models/Booking.js';
import CarRental from './models/CarRental.js';

const seedData = async () => {
    try {
        await sequelize.authenticate();
        console.log('Connected to database for seeding...');

        // Disable foreign key checks to allow dropping tables
        await sequelize.query('SET FOREIGN_KEY_CHECKS = 0');
        
        // Sync with { force: true } to clear existing data for a clean seed
        await sequelize.sync({ force: true });
        
        // Re-enable foreign key checks
        await sequelize.query('SET FOREIGN_KEY_CHECKS = 1');
        console.log('Database synced and cleared.');

        // 1. Create SUPERADMIN
        const salt = await bcrypt.genSalt(10);
        const adminHashedPassword = await bcrypt.hash('admin123', salt);
        
        const superAdmin = await Admin.create({
            name: 'Super Admin',
            email: 'admin@luxestays.com',
            password: adminHashedPassword,
            role: 'SUPERADMIN'
        });
        console.log('Super Admin created.');

        // 2. Create Sample User
        const userHashedPassword = await bcrypt.hash('user123', salt);
        const regularUser = await User.create({
            name: 'John Doe',
            email: 'john@example.com',
            password: userHashedPassword,
            phone: '+1234567890'
        });
        console.log('Regular User created.');

        // 3. Create Sample Hotels
        const hotels = [
            {
                name: 'Grand Riviera Resort',
                location: 'Paris',
                address: '123 Champs-Élysées, Paris, France',
                description: 'Experience the pinnacle of Parisian luxury at Grand Riviera Resort. Featuring breathtaking views of the Eiffel Tower and world-class amenities.',
                images: ['https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=1200'],
                managerId: superAdmin.id
            },
            {
                name: 'Alpine Vista Lodge',
                location: 'Zermatt',
                address: '45 Matterhorn St, Zermatt, Switzerland',
                description: 'A cozy yet sophisticated lodge nestled in the heart of the Swiss Alps. Perfect for ski enthusiasts and nature lovers.',
                images: ['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=1200'],
                managerId: superAdmin.id
            },
            {
                name: 'Azure Bay Sands',
                location: 'Maldives',
                address: 'Private Island #4, North Malé Atoll, Maldives',
                description: 'Overwater bungalows and crystal clear turquoise waters await you at Azure Bay Sands. Your private tropical paradise.',
                images: ['https://images.unsplash.com/photo-1439130490301-25e322d88054?auto=format&fit=crop&q=80&w=1200'],
                managerId: superAdmin.id
            },
            {
                name: 'Neon Tokyo Suites',
                location: 'Tokyo',
                address: 'Shinjuku City, Tokyo, Japan',
                description: 'Futuristic design meets traditional Japanese hospitality. Located in the heart of Tokyo vibrant Shinjuku district.',
                images: ['https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&q=80&w=1200'],
                managerId: superAdmin.id
            }
        ];

        const createdHotels = await Hotel.bulkCreate(hotels);
        console.log('Hotels seeded.');

        // 4. Create Sample Rooms for each hotel
        const rooms = [];
        createdHotels.forEach(hotel => {
            rooms.push(
                {
                    hotelId: hotel.id,
                    type: 'Deluxe Suite',
                    price: 450.00,
                    capacity_adults: 2,
                    capacity_children: 1,
                    count: 5,
                    isAvailable: true
                },
                {
                    hotelId: hotel.id,
                    type: 'Presidential Suite',
                    price: 1200.00,
                    capacity_adults: 3,
                    capacity_children: 2,
                    count: 2,
                    isAvailable: true
                },
                {
                    hotelId: hotel.id,
                    type: 'Standard Room',
                    price: 250.00,
                    capacity_adults: 2,
                    capacity_children: 0,
                    count: 10,
                    isAvailable: true
                }
            );
        });

        const createdRooms = await Room.bulkCreate(rooms);
        console.log('Rooms seeded.');

        // 5. Create Sample Booking and Car Rental
        const booking = await Booking.create({
            userId: regularUser.id,
            hotelId: createdHotels[0].id,
            roomId: createdRooms[0].id,
            checkIn: '2026-04-15',
            checkOut: '2026-04-20',
            adults: 2,
            children: 0,
            amount: 2250.00,
            status: 'CONFIRMED',
            paymentStatus: 'COMPLETED'
        });
        console.log('Sample Booking created.');

        await CarRental.create({
            userId: regularUser.id,
            bookingId: booking.id,
            pickupLocation: 'Charles de Gaulle Airport',
            pickupDate: '2026-04-15',
            pickupTime: '10:00:00',
            dropoffLocation: 'Charles de Gaulle Airport',
            dropoffDate: '2026-04-20',
            dropoffTime: '18:00:00',
            carType: 'Luxury Sedan',
            status: 'BOOKED'
        });
        console.log('Sample Car Rental created.');

        // 6. Create Sample Attractions
        const attractions = [
            {
                name: 'Eiffel Tower',
                location: 'Paris',
                description: 'The iconic iron lattice tower on the Champ de Mars in Paris, named after the engineer Gustave Eiffel.',
                images: ['https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&q=80&w=1200'],
                nearest_hotels: [createdHotels[0].id]
            },
            {
                name: 'Matterhorn',
                location: 'Zermatt',
                description: 'The Matterhorn is a mountain of the Alps, straddling the main watershed and border between Switzerland and Italy.',
                images: ['https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1200'],
                nearest_hotels: [createdHotels[1].id]
            },
            {
                name: 'Shinjuku Gyoen National Garden',
                location: 'Tokyo',
                description: 'A large park and garden in Shinjuku and Shibuya, Tokyo, Japan. It was originally a residence of the Naito family.',
                images: ['https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?auto=format&fit=crop&q=80&w=1200'],
                nearest_hotels: [createdHotels[3].id]
            }
        ];

        await Attraction.bulkCreate(attractions);
        console.log('Attractions seeded.');

        console.log('Seeding completed successfully!');
        process.exit();

    } catch (error) {
        console.error('Seeding failed!');
        if (error.name) console.error('Error Name:', error.name);
        if (error.message) console.error('Error Message:', error.message);
        if (error.sql) console.error('SQL:', error.sql);
        console.error('Full Error:', error);
        process.exit(1);
    }
};

seedData();
