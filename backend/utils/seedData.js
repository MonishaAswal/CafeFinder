const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Cafe = require('../models/Cafe');
const Review = require('../models/Review');

dotenv.config({ path: '../.env' }); // Load env variables if run directly

const dummyCafes = [
  {
    name: 'Blue Bottle Coffee',
    address: '315 Linden St, San Francisco, CA 94102',
    city: 'San Francisco',
    latitude: 37.7763,
    longitude: -122.4243,
    rating: 4.5,
    totalReviews: 24,
    priceLevel: 3,
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
    description: 'Trendy cafe known for its single-origin drip coffee, espresso, and clean, minimalist wood-accented atmosphere.',
    openingHours: [
      'Monday - Friday: 7:00 AM - 6:00 PM',
      'Saturday - Sunday: 8:00 AM - 6:00 PM'
    ],
    phone: '(510) 653-3394',
    website: 'https://bluebottlecoffee.com'
  },
  {
    name: 'Sightglass Coffee',
    address: '270 7th St, San Francisco, CA 94103',
    city: 'San Francisco',
    latitude: 37.7770,
    longitude: -122.4121,
    rating: 4.7,
    totalReviews: 38,
    priceLevel: 2,
    image: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=800&q=80',
    description: 'Rustic-modern bi-level industrial space offering house-roasted beans, manual brews, and a lively, social atmosphere.',
    openingHours: [
      'Monday - Friday: 7:00 AM - 7:00 PM',
      'Saturday - Sunday: 7:00 AM - 7:00 PM'
    ],
    phone: '(415) 861-1313',
    website: 'https://sightglasscoffee.com'
  },
  {
    name: 'Ritual Coffee Roasters',
    address: '1026 Valencia St, San Francisco, CA 94110',
    city: 'San Francisco',
    latitude: 37.7564,
    longitude: -122.4214,
    rating: 4.6,
    totalReviews: 18,
    priceLevel: 2,
    image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=800&q=80',
    description: 'A pioneer of the new wave coffee movement, serving bright, light-roasted espresso and pour-overs in a vibrant red cafe.',
    openingHours: [
      'Monday - Friday: 7:00 AM - 5:00 PM',
      'Saturday - Sunday: 8:00 AM - 6:00 PM'
    ],
    phone: '(415) 641-1011',
    website: 'https://ritualroasters.com'
  },
  {
    name: 'Four Barrel Coffee',
    address: '375 Valencia St, San Francisco, CA 94103',
    city: 'San Francisco',
    latitude: 37.7670,
    longitude: -122.4220,
    rating: 4.4,
    totalReviews: 15,
    priceLevel: 2,
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80',
    description: 'Industrial space featuring single-origin coffees roasted in-house, an espresso bar, and backyard patio seating.',
    openingHours: [
      'Monday - Sunday: 7:00 AM - 6:00 PM'
    ],
    phone: '(415) 896-4289',
    website: 'https://fourbarrelcoffee.com'
  },
  {
    name: 'The Mill',
    address: '736 Divisadero St, San Francisco, CA 94117',
    city: 'San Francisco',
    latitude: 37.7764,
    longitude: -122.4379,
    rating: 4.3,
    totalReviews: 12,
    priceLevel: 3,
    image: 'https://images.unsplash.com/photo-1453614512568-c4024d13c247?auto=format&fit=crop&w=800&q=80',
    description: 'Famous for its thick-cut artisanal toast and robust espresso drinks, set in a bright, high-ceilinged, white-tiled space.',
    openingHours: [
      'Monday - Sunday: 7:00 AM - 7:00 PM'
    ],
    phone: '(415) 345-1953',
    website: 'http://themillsf.com'
  },
  {
    name: 'Saint Frank Coffee',
    address: '2340 Polk St, San Francisco, CA 94109',
    city: 'San Francisco',
    latitude: 37.7984,
    longitude: -122.4222,
    rating: 4.8,
    totalReviews: 29,
    priceLevel: 3,
    image: 'https://images.unsplash.com/photo-1507133750040-4a8f57021571?auto=format&fit=crop&w=800&q=80',
    description: 'Elegant, Scandinavian-style minimalist cafe serving high-quality, direct-trade coffees and delicious pastries.',
    openingHours: [
      'Monday - Saturday: 7:00 AM - 6:00 PM',
      'Sunday: 8:00 AM - 6:00 PM'
    ],
    phone: '(415) 962-7589',
    website: 'https://www.saintfrankcoffee.com'
  },
  {
    name: 'Wrecking Ball Coffee Roasters',
    address: '2271 Union St, San Francisco, CA 94123',
    city: 'San Francisco',
    latitude: 37.7963,
    longitude: -122.4347,
    rating: 4.5,
    totalReviews: 10,
    priceLevel: 2,
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=800&q=80',
    description: 'Charming, compact cafe known for its custom pineapple wallpaper, sustainably sourced beans, and top-tier baristas.',
    openingHours: [
      'Monday - Friday: 7:00 AM - 5:00 PM',
      'Saturday - Sunday: 8:00 AM - 5:00 PM'
    ],
    phone: '(415) 638-6625',
    website: 'http://www.wreckingballcoffee.com'
  },
  {
    name: 'Reveille Coffee Co.',
    address: '200 Columbus Ave, San Francisco, CA 94133',
    city: 'San Francisco',
    latitude: 37.8016,
    longitude: -122.4080,
    rating: 4.6,
    totalReviews: 20,
    priceLevel: 2,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    description: 'Corner cafe offering delicious house-roasted espresso, breakfast plates, and draft beers in a sleek, triangular space.',
    openingHours: [
      'Monday - Friday: 7:00 AM - 6:00 PM',
      'Saturday - Sunday: 8:00 AM - 6:00 PM'
    ],
    phone: '(415) 789-6254',
    website: 'http://reveillesf.com'
  },
  {
    name: 'Philz Coffee',
    address: '3101 24th St, San Francisco, CA 94110',
    city: 'San Francisco',
    latitude: 37.7601,
    longitude: -122.4208,
    rating: 4.7,
    totalReviews: 45,
    priceLevel: 1,
    image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=800&q=80',
    description: 'Home of the famous Mint Mojito Iced Coffee. Known for customized pour-over blends made one cup at a time.',
    openingHours: [
      'Monday - Friday: 6:00 AM - 7:00 PM',
      'Saturday - Sunday: 6:30 AM - 7:00 PM'
    ],
    phone: '(415) 282-6600',
    website: 'https://www.philzcoffee.com'
  },
  {
    name: 'Sextant Coffee Roasters',
    address: '1415 Folsom St, San Francisco, CA 94103',
    city: 'San Francisco',
    latitude: 37.7746,
    longitude: -122.4036,
    rating: 4.4,
    totalReviews: 8,
    priceLevel: 2,
    image: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=800&q=80',
    description: 'Industrial-chic roastery serving Ethiopian single-origin brews, specialty coffee drinks, and artisanal pastries.',
    openingHours: [
      'Monday - Friday: 7:00 AM - 4:00 PM',
      'Saturday - Sunday: 8:00 AM - 5:00 PM'
    ],
    phone: '(415) 355-1415',
    website: 'http://www.sextantcoffee.com'
  }
];

const seedData = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/cafefinder';
    console.log('Connecting to MongoDB database for seeding...');
    await mongoose.connect(mongoUri);

    console.log('Clearing existing cafes...');
    await Cafe.deleteMany();
    console.log('Clearing existing reviews...');
    await Review.deleteMany();

    console.log('Inserting dummy cafes...');
    await Cafe.insertMany(dummyCafes);

    console.log('Database successfully seeded with cafes!');
    if (require.main === module) {
      process.exit(0);
    }
  } catch (error) {
    console.error('Error seeding database:', error);
    if (require.main === module) {
      process.exit(1);
    }
  }
};

// Run directly if called from command line
if (require.main === module) {
  seedData();
}

module.exports = seedData;
