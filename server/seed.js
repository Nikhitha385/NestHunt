const mongoose = require('mongoose');
const User = require('./models/User');
const Property = require('./models/Property');
const connectDB = require('./config/db');
require('dotenv').config();

const users = [
    {
        name: 'Rajesh Kumar',
        email: 'owner1@nesthunt.com',
        password: 'Owner@123',
        role: 'owner',
        phone: '9876543210'
    },
    {
        name: 'Priya Sharma',
        email: 'owner2@nesthunt.com',
        password: 'Owner@123',
        role: 'owner',
        phone: '9876543211'
    },
    {
        name: 'Amit Patel',
        email: 'student@nesthunt.com',
        password: 'Student@123',
        role: 'student',
        phone: '9876543212'
    }
];

const properties = [
    {
        title: 'Cozy PG near HITEC City',
        description: 'Well-furnished PG accommodation in the heart of HITEC City. Close to major IT companies like Google, Microsoft, and Amazon. 24/7 security, WiFi, and meals included.',
        address: 'Road No 1, Madhapur',
        city: 'Hyderabad',
        price: 8500,
        type: 'PG',
        gender: 'Male',
        facilities: ['WiFi', 'AC', 'Mess', 'Laundry', 'Parking', 'Security'],
        images: [
            'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
            'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800'
        ],
        rating: 4.5,
        numReviews: 12
    },
    {
        title: 'Modern 2BHK Apartment - Gachibowli',
        description: 'Spacious 2BHK apartment with modern amenities. Perfect for couples or small families. Located in the prime area of Gachibowli with easy access to all major IT hubs.',
        address: 'Gachibowli Main Road',
        city: 'Hyderabad',
        price: 18000,
        type: '2BHK',
        gender: 'Unisex',
        facilities: ['WiFi', 'AC', 'Gym', 'Swimming Pool', 'Parking', '24x7 Security'],
        images: [
            'https://images.unsplash.com/photo-1502672023488-70e25813eb80?w=800',
            'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800'
        ],
        rating: 4.8,
        numReviews: 8
    },
    {
        title: 'Girls PG - Kondapur',
        description: 'Safe and secure accommodation for working women and students. Situated in peaceful Kondapur locality. Homely food, clean rooms, and friendly environment.',
        address: 'Kothaguda, Kondapur',
        city: 'Hyderabad',
        price: 7500,
        type: 'PG',
        gender: 'Female',
        facilities: ['WiFi', 'Mess', 'Laundry', 'Security', 'TV Room'],
        images: [
            'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800',
            'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800'
        ],
        rating: 4.3,
        numReviews: 15
    },
    {
        title: 'Luxury Studio Apartment - Banjara Hills',
        description: 'Premium studio apartment in posh Banjara Hills area. Fully furnished with modern interiors, kitchen, and all amenities. Perfect for professionals.',
        address: 'Road No 12, Banjara Hills',
        city: 'Hyderabad',
        price: 15000,
        type: 'Studio',
        gender: 'Unisex',
        facilities: ['WiFi', 'AC', 'Kitchen', 'Parking', 'Security', 'Power Backup'],
        images: [
            'https://images.unsplash.com/photo-1556020685-ae41abfc9365?w=800',
            'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800'
        ],
        rating: 4.9,
        numReviews: 6
    },
    {
        title: 'Budget PG in Kukatpally',
        description: 'Affordable PG accommodation for students and working professionals. Basic amenities with clean rooms and good food. Walking distance from metro station.',
        address: 'KPHB Colony, Kukatpally',
        city: 'Hyderabad',
        price: 6000,
        type: 'PG',
        gender: 'Male',
        facilities: ['WiFi', 'Mess', 'Laundry', 'Security'],
        images: [
            'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800',
            'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800'
        ],
        rating: 4.0,
        numReviews: 20
    },
    {
        title: 'Premium 1BHK - Whitefield Bangalore',
        description: 'Elegant 1BHK apartment in Bangalore\'s IT corridor. Modern amenities, excellent connectivity, and peaceful environment. Ideal for young professionals.',
        address: 'Whitefield Main Road',
        city: 'Bangalore',
        price: 16000,
        type: '1BHK',
        gender: 'Unisex',
        facilities: ['WiFi', 'AC', 'Parking', 'Gym', 'Security', 'Power Backup'],
        images: [
            'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=800',
            'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800'
        ],
        rating: 4.7,
        numReviews: 10
    },
    {
        title: 'Unisex PG near Electronic City',
        description: 'Co-living space for both men and women with separate floors. Modern facilities, recreational area, and located near Electronic City for easy commute.',
        address: 'Hosur Road, Electronic City',
        city: 'Bangalore',
        price: 9000,
        type: 'PG',
        gender: 'Unisex',
        facilities: ['WiFi', 'AC', 'Mess', 'Gym', 'Recreation Room', 'Parking'],
        images: [
            'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800',
            'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800'
        ],
        rating: 4.4,
        numReviews: 18
    },
    {
        title: 'Spacious PG in T. Nagar Chennai',
        description: 'Comfortable PG accommodation in the heart of Chennai. Close to shopping areas, restaurants, and public transport. Vegetarian meals provided.',
        address: 'T. Nagar Main Road',
        city: 'Chennai',
        price: 8000,
        type: 'PG',
        gender: 'Male',
        facilities: ['WiFi', 'Mess', 'Laundry', 'TV', 'Security'],
        images: [
            'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800',
            'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800'
        ],
        rating: 4.2,
        numReviews: 14
    }
];

const seedDatabase = async () => {
    try {
        await connectDB();

        // Clear existing data
        await User.deleteMany({});
        await Property.deleteMany({});

        console.log('Cleared existing data...');

        // Create users
        const createdUsers = await User.create(users);
        console.log('Created users:', createdUsers.length);

        // Assign properties to owners (split properties between first two owners)
        const owner1 = createdUsers[0];
        const owner2 = createdUsers[1];

        // Assign properties alternately
        for (let i = 0; i < properties.length; i++) {
            properties[i].owner = i % 2 === 0 ? owner1._id : owner2._id;
        }

        // Create properties
        const createdProperties = await Property.create(properties);
        console.log('Created properties:', createdProperties.length);

        console.log('\n✅ Database seeded successfully!');
        console.log('\n📊 Summary:');
        console.log(`   - Users: ${createdUsers.length}`);
        console.log(`   - Properties: ${createdProperties.length}`);
        console.log('\n👤 Test Credentials:');
        console.log('   Owner 1: owner1@nesthunt.com / Owner@123');
        console.log('   Owner 2: owner2@nesthunt.com / Owner@123');
        console.log('   Student: student@nesthunt.com / Student@123');

        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();
