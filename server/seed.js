require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const Member = require('./models/Member');
const Brand = require('./models/Brand');
const Perfume = require('./models/Perfume');

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        // Clear existing data
        await Member.deleteMany({});
        await Brand.deleteMany({});
        await Perfume.deleteMany({});
        console.log('Cleared existing data');

        // Create Admin member (password must be hashed)
        const adminHashedPassword = await bcrypt.hash('admin123', 10);
        const admin = await Member.create({
            email: 'admin@myteam.com',
            password: adminHashedPassword,
            name: 'Do Nam Trung',
            YOB: 1990,
            gender: true,
            isAdmin: true
        });
        console.log('Admin created:', admin.email);

        // Create regular member (password must be hashed)
        const userHashedPassword = await bcrypt.hash('user123', 10);
        const member = await Member.create({
            email: 'user@example.com',
            password: userHashedPassword,
            name: 'Regular User',
            YOB: 1995,
            gender: false,
            isAdmin: false
        });
        console.log('Member created:', member.email);

        // Create Brands
        const brands = await Brand.insertMany([
            { brandName: 'Chanel' },
            { brandName: 'Dior' },
            { brandName: 'Tom Ford' },
            { brandName: 'Creed' },
            { brandName: 'Guerlain' }
        ]);
        console.log('Brands created:', brands.length);

        // Create Perfumes
        const perfumes = await Perfume.insertMany([
            {
                perfumeName: 'Chanel No. 5 Extrait',
                uri: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400',
                price: 450,
                concentration: 'Extrait',
                description: 'The legendary fragrance that defined modern perfumery. A timeless masterpiece.',
                ingredients: 'Aldehydes, Ylang-Ylang, Neroli, Jasmine, Rose, Sandalwood, Vetiver, Vanilla',
                volume: 15,
                targetAudience: 'female',
                brand: brands[0]._id
            },
            {
                perfumeName: 'Dior Sauvage',
                uri: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=400',
                price: 120,
                concentration: 'EDT',
                description: 'A raw and noble freshness, wild and magnetic.',
                ingredients: 'Bergamot, Pepper, Lavender, Geranium, Ambroxan, Cedar',
                volume: 100,
                targetAudience: 'male',
                brand: brands[1]._id
            },
            {
                perfumeName: 'Tom Ford Oud Wood',
                uri: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=400',
                price: 280,
                concentration: 'EDP',
                description: 'Rare, exotic and distinctive. A blend of exotic woods.',
                ingredients: 'Oud, Rosewood, Cardamom, Sandalwood, Vetiver, Tonka Bean, Amber',
                volume: 50,
                targetAudience: 'unisex',
                brand: brands[2]._id
            },
            {
                perfumeName: 'Creed Aventus',
                uri: 'https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=400',
                price: 380,
                concentration: 'EDP',
                description: 'Bold, masculine, and confident. A celebration of strength and success.',
                ingredients: 'Pineapple, Bergamot, Black Currant, Apple, Birch, Musk, Oakmoss, Ambergris',
                volume: 100,
                targetAudience: 'male',
                brand: brands[3]._id
            },
            {
                perfumeName: 'Guerlain Shalimar Extrait',
                uri: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400',
                price: 520,
                concentration: 'Extrait',
                description: 'The legendary oriental fragrance, inspired by the gardens of Shalimar.',
                ingredients: 'Bergamot, Lemon, Iris, Jasmine, Rose, Opoponax, Tonka Bean, Vanilla, Benzoin',
                volume: 30,
                targetAudience: 'female',
                brand: brands[4]._id
            },
            {
                perfumeName: 'Dior Miss Dior',
                uri: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=400',
                price: 135,
                concentration: 'EDP',
                description: 'A couture fragrance for a couture woman. Fresh and sparkling.',
                ingredients: 'Blood Orange, Mandarin, Grasse Rose, Jasmine, Patchouli, Musk',
                volume: 100,
                targetAudience: 'female',
                brand: brands[1]._id
            },
            {
                perfumeName: 'Tom Ford Tobacco Vanille',
                uri: 'https://images.unsplash.com/photo-1595425964071-2c1ecb10b52d?w=400',
                price: 320,
                concentration: 'EDP',
                description: 'Opulent, warm, and iconic. A modern take on classic tobacco.',
                ingredients: 'Tobacco Leaf, Spicy Notes, Vanilla, Cocoa, Dried Fruits, Woods',
                volume: 50,
                targetAudience: 'unisex',
                brand: brands[2]._id
            },
            {
                perfumeName: 'Creed Royal Oud',
                uri: 'https://images.unsplash.com/photo-1619994403073-2cec844b8e63?w=400',
                price: 420,
                concentration: 'EDP',
                description: 'Majestic and regal. A celebration of the king of ingredients.',
                ingredients: 'Pink Pepper, Lemon, Bergamot, Galbanum, Cedar, Oud, Sandalwood, Musk',
                volume: 75,
                targetAudience: 'unisex',
                brand: brands[3]._id
            }
        ]);
        console.log('Perfumes created:', perfumes.length);

        console.log('\n=== Seed completed successfully! ===');
        console.log('\nLogin credentials:');
        console.log('Admin: admin@myteam.com / admin123');
        console.log('User: user@example.com / user123');

        await mongoose.disconnect();
        console.log('\nDisconnected from MongoDB');
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedData();
