// Run: node server/seed.js
// Seeds admin user + all 12 products into MongoDB

require('dotenv').config();
const mongoose = require('mongoose');
const User     = require('./models/User');
const Product  = require('./models/Product');

const products = [
  { name:'Samsung Galaxy A55', brand:'Samsung', category:'phones', price:28999, oldPrice:34999, badge:'sale', rating:4.6, reviews:312, stock:30, image:'https://image.euronics.de/media/image/86/c3/97/528953ee-3c29-48a5-a3a2-24e6c9f974c2.jpg', description:'6.6" Super AMOLED, 50MP camera, 5000mAh battery, 8GB RAM.', colors:['Navy','Lilac','Ice Blue'], storage:['128GB','256GB'] },
  { name:'Redmi Note 13 Pro',  brand:'Xiaomi',  category:'phones', price:22999, badge:'new',  rating:4.5, reviews:189, stock:40, image:'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=400&fit=crop', description:'200MP camera, 120Hz AMOLED, 67W fast charging.', colors:['Midnight Black','Forest Green'], storage:['128GB','256GB'] },
  { name:'Acer Aspire Lite',   brand:'Acer',    category:'laptops',price:39999, oldPrice:46999, badge:'sale', rating:4.4, reviews:97, stock:15, image:'https://th.bing.com/th/id/OIP.WeUStmA8ML4nGBCnkMJWTQHaF2?w=229&h=181&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3', description:'Intel Core i5 12th Gen, 8GB RAM, 512GB SSD, Windows 11.', colors:['Silver'], storage:['512GB SSD'] },
  { name:'Sony WH-1000XM5',    brand:'Sony',    category:'audio',  price:24999, oldPrice:31990, badge:'sale', rating:4.9, reviews:541, stock:20, image:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop', description:'Industry-leading noise cancellation, 30hr battery.', colors:['Black','Platinum Silver'], storage:['N/A'] },
  { name:'boAt Airdopes 141',  brand:'boAt',    category:'audio',  price:999,   oldPrice:2499,  badge:'sale', rating:4.3, reviews:4210,stock:100,image:'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop', description:'42H total playtime, ENx mic, IPX4 water resistance.', colors:['Black','Blue','White'], storage:['N/A'] },
  { name:'Apple Watch SE 2',   brand:'Apple',   category:'wearables',price:29900,badge:'new', rating:4.7, reviews:228, stock:18, image:'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&h=400&fit=crop', description:'Crash detection, heart rate, sleep tracking, WR 50m.', colors:['Midnight','Starlight','Silver'], storage:['N/A'] },
  { name:'Anker 65W GaN Charger',brand:'Anker', category:'accessories',price:1799,oldPrice:2299,badge:'sale',rating:4.8,reviews:1120,stock:80,image:'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400&h=400&fit=crop', description:'Charges laptop, phone and tablet simultaneously.', colors:['Black','White'], storage:['N/A'] },
  { name:'HP Victus 15 Gaming',brand:'HP',      category:'laptops',price:62999, oldPrice:72000, badge:'hot',  rating:4.6, reviews:143, stock:10, image:'https://th.bing.com/th/id/OIP.Yq-4LkQvmYxLPECc1wfYHwHaGU?w=266&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3', description:'Ryzen 5 7535HS, RTX 3050, 16GB RAM, 512GB SSD.', colors:['Mica Silver'], storage:['512GB SSD'] },
  { name:'OnePlus Nord Buds 3',brand:'OnePlus', category:'audio',  price:2299,  oldPrice:2999,  badge:'sale', rating:4.4, reviews:678, stock:60, image:'https://th.bing.com/th/id/OIP.YwKM6Kv4sBZ0sxswP7WnaAHaFj?w=232&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3', description:'49dB ANC, 44H battery, IP55, fast charging.', colors:['Dew White','Vibe Green'], storage:['N/A'] },
  { name:'Logitech MX Master 3S',brand:'Logitech',category:'accessories',price:7495,oldPrice:8995,badge:'sale',rating:4.9,reviews:892,stock:35,image:'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop', description:'8K DPI sensor, ultra-quiet clicks, USB-C charging.', colors:['Black','Pale Grey'], storage:['N/A'] },
  { name:'Noise ColorFit Pro 5',brand:'Noise',  category:'wearables',price:3499, oldPrice:4999, badge:'hot',  rating:4.3, reviews:2340,stock:50, image:'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop', description:'1.85" AMOLED, Bluetooth calling, 110+ sports modes.', colors:['Black','Rose Gold','Blue'], storage:['N/A'] },
  { name:'USB-C Hub 7-in-1',   brand:'UrbanX', category:'accessories',price:1299,badge:'new',  rating:4.2, reviews:456, stock:70, image:'https://m.media-amazon.com/images/I/710bpBm-UEL._AC_.jpg', description:'HDMI 4K, 3x USB-A 3.0, SD card reader, USB-C PD 100W.', colors:['Space Grey'], storage:['N/A'] },
];

mongoose.connect(process.env.MONGO_URI).then(async () => {
  console.log('Connected to MongoDB');

  // Clear existing
  await Product.deleteMany({});
  await User.deleteMany({ email: 'admin@techzone.in' });

  // Seed products
  await Product.insertMany(products);
  console.log('✅ 12 products seeded');

  // Seed admin user
  await User.create({ name: 'Admin', email: 'admin@techzone.in', password: 'admin123', role: 'admin' });
  console.log('✅ Admin created: admin@techzone.in / admin123');

  mongoose.connection.close();
}).catch(console.error);
