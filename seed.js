const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);
require('dotenv').config();

const User = require('./models/User');
const Pet = require('./models/Pet');
const Product = require('./models/Product');
const Blog = require('./models/Blog');

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB...');

  await User.deleteMany();
  await Pet.deleteMany();
  await Product.deleteMany();
  await Blog.deleteMany();

  // Admin + User
  const admin = await User.create({ name: 'Admin User', email: 'admin@petmart.com', password: 'admin123', role: 'admin' });
  await User.create({ name: 'John Doe', email: 'user@petmart.com', password: 'user123', role: 'user' });
  console.log('✅ Users created');

  // Pets
  await Pet.insertMany([
    { name: 'Bruno', species: 'Dog', breed: 'Labrador', age: 2, gender: 'Male', price: 15000, description: 'Friendly and energetic Labrador who loves to play fetch and cuddle.', images: ['https://images.unsplash.com/photo-1552053831-71594a27632d?w=400'], isAdoptable: false, isAvailable: true, vaccinated: true, weight: 28, color: 'Golden' },
    { name: 'Luna', species: 'Cat', breed: 'Persian', age: 1, gender: 'Female', price: 12000, description: 'Beautiful Persian cat with silky fur, loves being pampered.', images: ['https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400'], isAdoptable: false, isAvailable: true, vaccinated: true, weight: 4, color: 'White' },
    { name: 'Max', species: 'Dog', breed: 'German Shepherd', age: 3, gender: 'Male', price: 20000, description: 'Intelligent and loyal German Shepherd, great with families.', images: ['https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?w=400'], isAdoptable: true, isAvailable: true, vaccinated: true, weight: 35, color: 'Black and Tan' },
    { name: 'Tweety', species: 'Bird', breed: 'Canary', age: 1, gender: 'Male', price: 2500, description: 'Beautiful singing canary bird, very active and cheerful.', images: ['https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=400'], isAdoptable: false, isAvailable: true, vaccinated: false, weight: 0.02, color: 'Yellow' },
    { name: 'Bella', species: 'Dog', breed: 'Golden Retriever', age: 1, gender: 'Female', price: 18000, description: 'Adorable Golden Retriever puppy, very playful and loving.', images: ['https://images.unsplash.com/photo-1601979031925-424e53b6caaa?w=400'], isAdoptable: true, isAvailable: true, vaccinated: true, weight: 12, color: 'Golden' },
    { name: 'Nemo', species: 'Fish', breed: 'Clownfish', age: 1, gender: 'Male', price: 500, description: 'Bright orange clownfish, perfect for home aquariums.', images: ['https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?w=400'], isAdoptable: false, isAvailable: true, vaccinated: false, weight: 0.1, color: 'Orange' },
    { name: 'Coco', species: 'Rabbit', breed: 'Holland Lop', age: 1, gender: 'Female', price: 3000, description: 'Adorable Holland Lop rabbit with floppy ears, very gentle.', images: ['https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=400'], isAdoptable: true, isAvailable: true, vaccinated: false, weight: 1.5, color: 'Brown' },
    { name: 'Charlie', species: 'Dog', breed: 'Beagle', age: 2, gender: 'Male', price: 14000, description: 'Playful Beagle with a great nose, loves outdoor adventures.', images: ['https://images.unsplash.com/photo-1505628346881-b72b27e84530?w=400'], isAdoptable: false, isAvailable: true, vaccinated: true, weight: 10, color: 'Tricolor' },
    { name: 'Milo', species: 'Cat', breed: 'Siamese', age: 2, gender: 'Male', price: 10000, description: 'Talkative Siamese cat, very social and loves attention.', images: ['https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?w=400'], isAdoptable: false, isAvailable: true, vaccinated: true, weight: 5, color: 'Cream and Brown' },
    { name: 'Daisy', species: 'Dog', breed: 'Poodle', age: 1, gender: 'Female', price: 22000, description: 'Intelligent and hypoallergenic Poodle, great for all families.', images: ['https://images.unsplash.com/photo-1616149672801-1b95c7a41546?w=400'], isAdoptable: false, isAvailable: true, vaccinated: true, weight: 8, color: 'White' },
    { name: 'Rocky', species: 'Dog', breed: 'Rottweiler', age: 4, gender: 'Male', price: 25000, description: 'Strong and loyal Rottweiler, well trained and family friendly.', images: ['https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400'], isAdoptable: true, isAvailable: true, vaccinated: true, weight: 45, color: 'Black and Tan' },
    { name: 'Kitty', species: 'Cat', breed: 'Maine Coon', age: 3, gender: 'Female', price: 15000, description: 'Large and fluffy Maine Coon, gentle giant of the cat world.', images: ['https://images.unsplash.com/photo-1595433707802-6b2626ef1c91?w=400'], isAdoptable: false, isAvailable: true, vaccinated: true, weight: 7, color: 'Tabby' },
  ]);
  console.log('✅ Pets created');

  // Products
  await Product.insertMany([
    { name: 'Premium Dog Food - Royal Canin', category: 'Food', petType: 'Dog', price: 1299, stock: 50, description: 'High-quality nutrition for adult dogs. Supports healthy digestion and shiny coat.', images: ['https://images.unsplash.com/photo-1589924691995-400dc9a68a58?w=400'], rating: 4.5, numReviews: 24 },
    { name: 'Cat Wet Food - Whiskas', category: 'Food', petType: 'Cat', price: 499, stock: 100, description: 'Delicious wet food for cats with real chicken and gravy.', images: ['https://images.unsplash.com/photo-1601758125946-6ec2ef64daf8?w=400'], rating: 4.2, numReviews: 18 },
    { name: 'Dog Rope Toy Set', category: 'Toys', petType: 'Dog', price: 399, stock: 75, description: 'Durable rope toys for dogs, great for tug of war and chewing.', images: ['https://images.unsplash.com/photo-1535007813344-2e270f22b1da?w=400'], rating: 4.7, numReviews: 31 },
    { name: 'Cat Scratching Post', category: 'Accessories', petType: 'Cat', price: 799, stock: 30, description: 'Sturdy sisal rope scratching post to keep your cat entertained.', images: ['https://images.unsplash.com/photo-1545249390-6bdfa286032f?w=400'], rating: 4.3, numReviews: 15 },
    { name: 'Dog Collar & Leash Set', category: 'Accessories', petType: 'Dog', price: 599, stock: 60, description: 'Adjustable nylon collar and leash set, comfortable for all breeds.', images: ['https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400'], rating: 4.6, numReviews: 42 },
    { name: 'Pet Grooming Kit', category: 'Grooming', petType: 'All', price: 1499, stock: 25, description: 'Complete grooming kit with brush, comb, nail clipper and scissors.', images: ['https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400'], rating: 4.4, numReviews: 20 },
    { name: 'Bird Cage - Spacious', category: 'Accessories', petType: 'Bird', price: 2499, stock: 15, description: 'Large and airy bird cage with perches, food bowls and swing.', images: ['https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=400'], rating: 4.1, numReviews: 9 },
    { name: 'Fish Tank 20L with Filter', category: 'Accessories', petType: 'Fish', price: 1999, stock: 20, description: 'Complete aquarium kit with LED light, filter and air pump.', images: ['https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?w=400'], rating: 4.5, numReviews: 13 },
    { name: 'Dog Shampoo - Neem & Aloe', category: 'Grooming', petType: 'Dog', price: 299, stock: 80, description: 'Natural neem and aloe vera dog shampoo for shiny and healthy coat.', images: ['https://images.unsplash.com/photo-1589924691995-400dc9a68a58?w=400'], rating: 4.3, numReviews: 27 },
    { name: 'Cat Litter - Clumping', category: 'Accessories', petType: 'Cat', price: 699, stock: 45, description: 'Premium clumping cat litter, odour control formula, 5kg pack.', images: ['https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400'], rating: 4.2, numReviews: 33 },
    { name: 'Dog Vitamin Supplements', category: 'Medicine', petType: 'Dog', price: 899, stock: 40, description: 'Daily vitamin and mineral supplements for active and healthy dogs.', images: ['https://images.unsplash.com/photo-1601758125946-6ec2ef64daf8?w=400'], rating: 4.6, numReviews: 19 },
    { name: 'Interactive Cat Wand Toy', category: 'Toys', petType: 'Cat', price: 249, stock: 90, description: 'Feather wand toy to keep your cat active and entertained for hours.', images: ['https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?w=400'], rating: 4.8, numReviews: 44 },
  ]);
  console.log('✅ Products created');

  // Blogs
  await Blog.insertMany([
    { title: '10 Tips for Training Your New Puppy', excerpt: 'Bringing home a puppy is exciting! Here are the top 10 training tips every new pet owner needs.', content: 'Training a puppy requires patience and consistency. Start with basic commands like sit, stay, and come. Use positive reinforcement with treats and praise.\n\n1. Start early — puppies learn fast between 8-16 weeks\n2. Keep sessions short — 5-10 minutes max\n3. Use high-value treats\n4. Be consistent with commands\n5. Socialize with other dogs and people\n6. Crate training helps with security\n7. Never use punishment — only positive reinforcement\n8. Teach leash walking from day one\n9. Practice in different environments\n10. Be patient and celebrate small wins!', image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800', category: 'Training', author: admin._id, tags: ['puppy', 'training', 'tips'] },
    { title: 'Best Foods for Your Cat in 2024', excerpt: 'Nutrition is key to your cat\'s health. Discover what foods are best for your feline friend.', content: 'Cats are obligate carnivores, meaning they need meat to survive. A balanced diet is crucial for their health and longevity.\n\nTop recommended foods:\n- High-protein wet food (chicken, turkey, fish)\n- Grain-free dry kibble\n- Raw diet (with vet guidance)\n- Limited carbohydrates\n\nFoods to avoid:\n- Onions and garlic\n- Chocolate\n- Grapes and raisins\n- Dairy products\n\nAlways ensure fresh water is available. Consult your vet before making dietary changes.', image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800', category: 'Cat Care', author: admin._id, tags: ['cat', 'nutrition', 'food'] },
    { title: 'How to Keep Your Aquarium Fish Healthy', excerpt: 'Fish care is more than just water and food. Learn the secrets to a thriving aquarium.', content: 'Keeping fish healthy requires maintaining proper water conditions and regular care.\n\nKey factors:\n1. Water quality — test pH, ammonia, nitrites weekly\n2. Temperature — most tropical fish need 24-27°C\n3. Filtration — essential for removing waste\n4. Regular water changes — 20-30% weekly\n5. Proper feeding — feed small amounts twice daily\n6. Tank size — bigger is always better\n7. Compatible tank mates — research before mixing species\n\nCommon diseases to watch for: ich (white spots), fin rot, and swim bladder issues. Early detection is key!', image: 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?w=800', category: 'General', author: admin._id, tags: ['fish', 'aquarium', 'care'] },
    { title: 'Understanding Dog Body Language', excerpt: 'Dogs communicate through body language. Learn what your dog is really telling you.', content: 'Reading your dog\'s body language helps build a stronger bond and prevents misunderstandings.\n\nHappy signals:\n- Relaxed tail wag\n- Soft eyes and relaxed ears\n- Play bow (front down, back up)\n- Loose, wiggly body\n\nStress signals:\n- Tail tucked between legs\n- Whale eye (whites showing)\n- Lip licking and yawning\n- Ears pinned back\n\nAggression warning signs:\n- Stiff body and tail\n- Direct hard stare\n- Raised hackles\n- Low growl\n\nNever punish stress signals — they are communication. Always give your dog an escape route from stressful situations.', image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=800', category: 'Dog Care', author: admin._id, tags: ['dog', 'behavior', 'training'] },
    { title: 'Grooming Your Pet at Home — Complete Guide', excerpt: 'Save money and bond with your pet by grooming them at home with these expert tips.', content: 'Regular grooming keeps your pet healthy and comfortable. Here\'s how to do it right at home.\n\nTools you need:\n- Slicker brush\n- Metal comb\n- Nail clippers\n- Pet shampoo\n- Ear cleaning solution\n- Cotton balls\n\nStep-by-step grooming:\n1. Brush coat thoroughly before bathing\n2. Use lukewarm water\n3. Apply pet shampoo and lather well\n4. Rinse completely — no residue\n5. Dry with towel or low-heat dryer\n6. Trim nails carefully\n7. Clean ears gently\n8. Brush teeth with pet toothpaste\n\nHow often:\n- Dogs: every 4-6 weeks\n- Cats: monthly for long-haired breeds\n- Nails: every 2-3 weeks', image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=800', category: 'General', author: admin._id, tags: ['grooming', 'care', 'tips'] },
    { title: 'Why Adopt a Pet Instead of Buying', excerpt: 'Millions of pets are in shelters waiting for a forever home. Here\'s why adoption is the best choice.', content: 'Adopting a pet is one of the most rewarding decisions you can make. Here\'s why you should consider it.\n\nBenefits of adoption:\n1. You save a life — shelters are overcrowded\n2. Adopted pets show immense gratitude\n3. Usually vaccinated and spayed/neutered\n4. Lower cost than buying from breeders\n5. Adult pets are already trained\n6. You know their personality upfront\n7. Fight against puppy mills\n\nWhat to expect:\n- Medical history provided\n- Behavior assessment done\n- Support from shelter staff\n- Trial period available\n\nVisit our adoption page and give a pet their forever home today!', image: 'https://images.unsplash.com/photo-1601979031925-424e53b6caaa?w=800', category: 'General', author: admin._id, tags: ['adoption', 'rescue', 'shelter'] },
  ]);
  console.log('✅ Blogs created');

  console.log('\n🎉 Database seeded successfully!');
  console.log('📧 Admin login: admin@petmart.com / admin123');
  console.log('📧 User login:  user@petmart.com / user123');
  process.exit(0);
};

seed().catch(e => { console.error(e); process.exit(1); });
