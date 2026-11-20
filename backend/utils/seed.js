const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });
const mongoose = require('mongoose');
const User = require('../models/User');
const Book = require('../models/Book');
const Order = require('../models/Order');

const sampleBooks = [
  {
    title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
    author: 'Robert C. Martin',
    price: 34.99,
    genre: 'Technology',
    stock: 25,
    ISBN: '978-0132350884',
    description: 'Even bad code can function. But if code isn’t clean, it can bring a development organization to its knees. Every year, countless hours and significant resources are lost because of poorly written code. Clean Code is divided into three parts that guide developers in producing professional code.',
    image: 'https://images.unsplash.com/photo-1532012164546-f432f2e3777a?auto=format&fit=crop&q=80&w=600',
    rating: 4.9,
    numReviews: 128,
    featured: true,
  },
  {
    title: 'The Pragmatic Programmer: Your Journey to Mastery',
    author: 'David Thomas, Andrew Hunt',
    price: 39.99,
    genre: 'Technology',
    stock: 18,
    ISBN: '978-0135957059',
    description: 'The Pragmatic Programmer cuts through the increasing specialization and technicalities of modern software development to examine the core process: taking a requirement and producing working, maintainable code that delights users.',
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=600',
    rating: 4.8,
    numReviews: 95,
    featured: true,
  },
  {
    title: 'Atomic Habits: An Easy & Proven Way to Build Good Habits',
    author: 'James Clear',
    price: 18.5,
    genre: 'Self-Help',
    stock: 40,
    ISBN: '978-0735211292',
    description: 'No matter your goals, Atomic Habits offers a proven framework for improving every day. James Clear, one of the world\'s leading experts on habit formation, reveals practical strategies that teach you exactly how to form good habits and break bad ones.',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=600',
    rating: 4.9,
    numReviews: 310,
    featured: true,
  },
  {
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    price: 44.99,
    genre: 'Technology',
    stock: 15,
    ISBN: '978-1449373320',
    description: 'Data is at the center of many challenges in system design today. Difficult issues need to be figured out, such as scalability, consistency, reliability, efficiency, and maintainability. In addition, we have an overwhelming variety of tools to choose from.',
    image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=600',
    rating: 4.9,
    numReviews: 82,
    featured: true,
  },
  {
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    price: 12.99,
    genre: 'Fiction',
    stock: 32,
    ISBN: '978-0061120084',
    description: 'The unforgettable novel of a childhood in a sleepy Southern town and the crisis of conscience that rocked it. Compassionate, dramatic, and deeply moving, To Kill A Mockingbird takes readers to the roots of human behavior.',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=600',
    rating: 4.8,
    numReviews: 240,
    featured: false,
  },
  {
    title: '1984',
    author: 'George Orwell',
    price: 11.49,
    genre: 'Sci-Fi',
    stock: 28,
    ISBN: '978-0451524935',
    description: 'Written in 1948, 1984 was George Orwell\'s chilling prophecy about the future. And while the year 1984 has come and gone, his dystopian vision of a government that will do anything to control the narrative is timelier than ever.',
    image: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=600',
    rating: 4.7,
    numReviews: 198,
    featured: true,
  },
  {
    title: 'Sapiens: A Brief History of Humankind',
    author: 'Yuval Noah Harari',
    price: 22.95,
    genre: 'Non-Fiction',
    stock: 22,
    ISBN: '978-0062316097',
    description: 'From a renowned historian comes a groundbreaking narrative of humanity\'s creation and evolution—a #1 international bestseller—that explores the ways in which biology and history have defined us and enhanced our understanding of what it means to be "human".',
    image: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&q=80&w=600',
    rating: 4.7,
    numReviews: 165,
    featured: true,
  },
  {
    title: 'Dune',
    author: 'Frank Herbert',
    price: 16.99,
    genre: 'Sci-Fi',
    stock: 35,
    ISBN: '978-0441172719',
    description: 'Set on the desert planet Arrakis, Dune is the story of the boy Paul Atreides, heir to a noble family tasked with ruling an inhospitable world where the only thing of value is the "spice" melange.',
    image: 'https://images.unsplash.com/photo-1506466010722-395aa2bef877?auto=format&fit=crop&q=80&w=600',
    rating: 4.8,
    numReviews: 177,
    featured: false,
  },
  {
    title: 'The Psychology of Money',
    author: 'Morgan Housel',
    price: 17.2,
    genre: 'Finance',
    stock: 29,
    ISBN: '978-0857197689',
    description: 'Doing well with money isn’t necessarily about what you know. It’s about how you behave. And behavior is hard to teach, even to really smart people. Money—investing, personal finance, and business decisions—is typically taught as a math-based field.',
    image: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&q=80&w=600',
    rating: 4.8,
    numReviews: 220,
    featured: true,
  },
  {
    title: 'Steve Jobs',
    author: 'Walter Isaacson',
    price: 24.0,
    genre: 'Biography',
    stock: 14,
    ISBN: '978-1451648539',
    description: 'Based on more than forty interviews with Jobs conducted over two years—as well as interviews with more than a hundred family members, friends, adversaries, competitors, and colleagues—Walter Isaacson has written a riveting story of the roller-coaster life and searingly intense personality of a creative entrepreneur.',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=600',
    rating: 4.7,
    numReviews: 140,
    featured: false,
  },
  {
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    price: 15.5,
    genre: 'Fantasy',
    stock: 30,
    ISBN: '978-0547928227',
    description: 'A great modern classic and the prelude to The Lord of the Rings. Bilbo Baggins is a hobbit who enjoys a comfortable, unambitious life, rarely traveling any farther than his pantry or cellar. But his contentment is disturbed when the wizard Gandalf and a company of dwarves arrive.',
    image: 'https://images.unsplash.com/photo-1476275466078-4007374efbbe?auto=format&fit=crop&q=80&w=600',
    rating: 4.9,
    numReviews: 280,
    featured: false,
  },
  {
    title: 'Thinking, Fast and Slow',
    author: 'Daniel Kahneman',
    price: 19.99,
    genre: 'Psychology',
    stock: 19,
    ISBN: '978-0374533557',
    description: 'The monumental bestseller that has transformed how we understand human thinking. Daniel Kahneman takes us on a groundbreaking tour of the mind and explains the two systems that drive the way we think.',
    image: 'https://images.unsplash.com/photo-1499244571948-7ccddb3583f1?auto=format&fit=crop&q=80&w=600',
    rating: 4.6,
    numReviews: 130,
    featured: false,
  },
  {
    title: 'The Silent Patient',
    author: 'Alex Michaelides',
    price: 13.5,
    genre: 'Mystery',
    stock: 24,
    ISBN: '978-1250301696',
    description: 'Alicia Berenson’s life is seemingly perfect. A famous painter married to an in-demand fashion photographer, she lives in a grand house with big windows overlooking a park in one of London’s most desirable areas. One evening her husband returns home late from a fashion shoot, and Alicia shoots him five times in the face, and then never speaks another word.',
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=600',
    rating: 4.5,
    numReviews: 115,
    featured: false,
  },
  {
    title: 'Deep Work: Rules for Focused Success in a Distracted World',
    author: 'Cal Newport',
    price: 17.5,
    genre: 'Productivity',
    stock: 4,
    ISBN: '978-1455586691',
    description: 'One of the most valuable skills in our economy is becoming increasingly rare. If you master this skill, you\'ll achieve extraordinary results. Deep work is the ability to focus without distraction on a cognitively demanding task.',
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=600',
    rating: 4.8,
    numReviews: 190,
    featured: true,
  },
  {
    title: 'Zero to One: Notes on Startups, or How to Build the Future',
    author: 'Peter Thiel, Blake Masters',
    price: 16.0,
    genre: 'Business',
    stock: 2,
    ISBN: '978-0804139298',
    description: 'If you want to build a better future, you must believe in secrets. The great secret of our time is that there are still uncharted frontiers to explore and new inventions to create. In Zero to One, legendary entrepreneur and investor Peter Thiel shows how we can find singular ways to create those new things.',
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&q=80&w=600',
    rating: 4.7,
    numReviews: 145,
    featured: false,
  },
];

const seedDatabase = async () => {
  try {
    console.log('[Seeder] Connecting to MongoDB...');
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(process.env.MONGODB_URI);
    }

    console.log('[Seeder] Clearing existing users, books, and orders...');
    await User.deleteMany({});
    await Book.deleteMany({});
    await Order.deleteMany({});

    console.log('[Seeder] Creating admin and customer users...');
    const adminUser = await User.create({
      name: 'Ambuj Yadav (Admin)',
      email: 'admin@bookstore.com',
      password: 'adminPassword123',
      role: 'admin',
    });

    const customerUser = await User.create({
      name: 'Jane Customer',
      email: 'customer@bookstore.com',
      password: 'customerPassword123',
      role: 'customer',
    });

    console.log('[Seeder] Inserting sample book catalog...');
    const createdBooks = await Book.insertMany(sampleBooks);
    console.log(`[Seeder] Inserted ${createdBooks.length} books.`);

    console.log('[Seeder] Creating sample orders...');
    await Order.create([
      {
        user: customerUser._id,
        customerDetails: {
          name: customerUser.name,
          email: customerUser.email,
          phone: '+91 9876543210',
          address: {
            street: '42 MG Road, Sector 14',
            city: 'Bengaluru',
            state: 'Karnataka',
            zipCode: '560001',
            country: 'India',
          },
        },
        items: [
          {
            book: createdBooks[0]._id,
            title: createdBooks[0].title,
            author: createdBooks[0].author,
            price: createdBooks[0].price,
            image: createdBooks[0].image,
            quantity: 1,
          },
          {
            book: createdBooks[2]._id,
            title: createdBooks[2].title,
            author: createdBooks[2].author,
            price: createdBooks[2].price,
            image: createdBooks[2].image,
            quantity: 2,
          },
        ],
        totalPrice: Math.round((createdBooks[0].price + createdBooks[2].price * 2) * 100) / 100,
        status: 'Delivered',
        paymentStatus: 'Completed',
        paymentMethod: 'Credit Card',
      },
      {
        user: customerUser._id,
        customerDetails: {
          name: customerUser.name,
          email: customerUser.email,
          phone: '+91 9876543210',
          address: {
            street: '42 MG Road, Sector 14',
            city: 'Bengaluru',
            state: 'Karnataka',
            zipCode: '560001',
            country: 'India',
          },
        },
        items: [
          {
            book: createdBooks[1]._id,
            title: createdBooks[1].title,
            author: createdBooks[1].author,
            price: createdBooks[1].price,
            image: createdBooks[1].image,
            quantity: 1,
          },
        ],
        totalPrice: createdBooks[1].price,
        status: 'Processing',
        paymentStatus: 'Completed',
        paymentMethod: 'UPI',
      },
    ]);

    console.log('========================================================');
    console.log('✅ DATABASE SEEDING COMPLETED SUCCESSFULLY!');
    console.log('👤 Admin User:    admin@bookstore.com    / adminPassword123');
    console.log('👤 Customer User: customer@bookstore.com / customerPassword123');
    console.log(`📚 Books Catalog: ${createdBooks.length} books inserted`);
    console.log('========================================================');
  } catch (error) {
    console.error('[Seeder Error]', error);
  }
};

const autoSeedIfEmpty = async () => {
  try {
    const bookCount = await Book.countDocuments();
    if (bookCount === 0) {
      console.log('[AutoSeed] Books collection is empty. Running initial database seed...');
      await seedDatabase();
    } else {
      console.log(`[AutoSeed] Database already initialized with ${bookCount} books.`);
    }
  } catch (error) {
    console.error('[AutoSeed Error]', error.message);
  }
};

if (require.main === module) {
  seedDatabase().then(() => {
    mongoose.connection.close();
    process.exit(0);
  });
}

module.exports = { seedDatabase, autoSeedIfEmpty };
