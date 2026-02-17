const mongoose = require('mongoose');
require('dotenv').config();

const Animal = require('./models/Animal');
const User = require('./models/User');

const connectDB = async () => {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/compassionate-animal-hub');
  console.log('✅ MongoDB Connected');
};

const sampleUsers = [
  {
    name: 'Admin User',
    email: 'admin@compassionatehub.com',
    password: 'admin123',
    role: 'admin'
  },
  {
    name: 'John Doe',
    email: 'user@compassionatehub.com',
    password: 'user123',
    role: 'user'
  }
];

const sampleAnimals = [
  { name: 'Max', species: 'Dog', breed: 'Golden Retriever', age: '3 years', gender: 'Male', size: 'Large', description: 'Max is a friendly and energetic golden retriever who loves to play fetch and go on long walks. He is great with kids and other dogs!', healthStatus: 'Healthy, vaccinated', imageUrl: 'https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=800', status: 'Available', rescueStory: 'Max was found abandoned in a park. Despite his rough start, he remained loving and trusting of people.', adoptionFee: 150, location: 'New York, NY' },
  { name: 'Luna', species: 'Cat', breed: 'Persian', age: '2 years', gender: 'Female', size: 'Small', description: 'Luna is a gentle and affectionate Persian cat who loves cuddles and quiet afternoons. She is perfect for apartment living.', healthStatus: 'Healthy, spayed, vaccinated', imageUrl: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=800', status: 'Available', rescueStory: 'Luna was surrendered by her previous owner who could no longer care for her due to allergies.', adoptionFee: 100, location: 'Los Angeles, CA' },
  { name: 'Charlie', species: 'Dog', breed: 'Labrador Mix', age: '5 years', gender: 'Male', size: 'Large', description: 'Charlie is a loyal and gentle soul who enjoys leisurely walks and belly rubs. He is house-trained and well-behaved.', healthStatus: 'Healthy, neutered, vaccinated', imageUrl: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800', status: 'Available', rescueStory: 'Charlie was rescued from a neglectful situation but has blossomed into a loving companion.', adoptionFee: 125, location: 'Chicago, IL' },
  { name: 'Bella', species: 'Cat', breed: 'Tabby', age: '1 year', gender: 'Female', size: 'Small', description: 'Bella is a playful and curious young cat who loves interactive toys and climbing. She has endless energy!', healthStatus: 'Healthy, spayed, vaccinated', imageUrl: 'https://images.unsplash.com/photo-1529778873920-4da4926a72c2?w=800', status: 'Available', adoptionFee: 75, location: 'Austin, TX' },
  { name: 'Rocky', species: 'Dog', breed: 'German Shepherd', age: '4 years', gender: 'Male', size: 'Large', description: 'Rocky is an intelligent and protective dog who would do well in an active household. He knows basic commands.', healthStatus: 'Healthy, neutered, vaccinated', imageUrl: 'https://images.unsplash.com/photo-1568572933382-74d440642117?w=800', status: 'Available', specialNeeds: ['Needs experienced owner'], adoptionFee: 175, location: 'Seattle, WA' },
  { name: 'Whiskers', species: 'Cat', breed: 'Siamese', age: '6 months', gender: 'Male', size: 'Small', description: 'Whiskers is a vocal and social kitten who loves attention. He is very playful and would do well with other cats.', healthStatus: 'Healthy, neutered, vaccinated', imageUrl: 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?w=800', status: 'Available', adoptionFee: 80, location: 'Boston, MA' },
  { name: 'Daisy', species: 'Dog', breed: 'Beagle', age: '2 years', gender: 'Female', size: 'Medium', description: 'Daisy is a sweet and friendly beagle with a nose for adventure. She loves sniffing around the yard.', healthStatus: 'Healthy, spayed, vaccinated', imageUrl: 'https://images.unsplash.com/photo-1505628346881-b72b27e84530?w=800', status: 'In Foster', adoptionFee: 140, location: 'Denver, CO' },
  { name: 'Mittens', species: 'Cat', breed: 'Domestic Shorthair', age: '7 years', gender: 'Female', size: 'Medium', description: 'Mittens is a calm and independent senior cat who enjoys sunbathing and quiet companionship.', healthStatus: 'Healthy, spayed, vaccinated', imageUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800', status: 'Available', specialNeeds: ['Senior cat, quiet home'], adoptionFee: 50, location: 'Portland, OR' },
  { name: 'Buddy', species: 'Dog', breed: 'Corgi Mix', age: '3 years', gender: 'Male', size: 'Medium', description: 'Buddy is an adorable and spirited dog with short legs and a big personality. He is great with families.', healthStatus: 'Healthy, neutered, vaccinated', imageUrl: 'https://images.unsplash.com/photo-1546975490-e8b92a360b24?w=800', status: 'Available', adoptionFee: 135, location: 'San Francisco, CA' },
  { name: 'Shadow', species: 'Cat', breed: 'Black Cat', age: '4 years', gender: 'Male', size: 'Medium', description: 'Shadow is a sleek black cat with a gentle disposition. He is a lap cat who loves being near his humans.', healthStatus: 'Healthy, neutered, vaccinated', imageUrl: 'https://images.unsplash.com/photo-1529257414772-1960b7bea4eb?w=800', status: 'Available', adoptionFee: 60, location: 'Miami, FL' },
  { name: 'Coco', species: 'Rabbit', breed: 'Holland Lop', age: '1 year', gender: 'Female', size: 'Small', description: 'Coco is a gentle and curious bunny who loves fresh vegetables and hopping around. She is litter-trained!', healthStatus: 'Healthy, spayed', imageUrl: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=800', status: 'Available', adoptionFee: 45, location: 'Phoenix, AZ' },
  { name: 'Duke', species: 'Dog', breed: 'Rottweiler', age: '6 years', gender: 'Male', size: 'Large', description: 'Duke is a gentle giant who loves his family fiercely. Despite his size, he is calm and well-mannered indoors.', healthStatus: 'Healthy, neutered, vaccinated', imageUrl: 'https://images.unsplash.com/photo-1477884143921-51d0a574ee09?w=800', status: 'Available', specialNeeds: ['Experienced owner'], adoptionFee: 160, location: 'Dallas, TX' }
];

const seedDatabase = async () => {
  try {
    await connectDB();

    await Animal.deleteMany({});
    await User.deleteMany({});
    console.log('🗑️  Cleared existing data');

    await Animal.insertMany(sampleAnimals);
    console.log(`✅ Added ${sampleAnimals.length} animals`);

    for (const userData of sampleUsers) {
      await User.create(userData);
    }
    console.log(`✅ Added ${sampleUsers.length} users`);

    console.log('\n🔐 Login Credentials:');
    console.log('   Admin  → admin@compassionatehub.com / admin123');
    console.log('   User   → user@compassionatehub.com  / user123');
    console.log('\n🎉 Database seeded successfully!\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
