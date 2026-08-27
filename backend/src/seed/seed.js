import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import { env } from '../config/env.js';

import User from '../models/user.model.js';
import Category from '../models/category.model.js';
import Brand from '../models/brand.model.js';
import Product from '../models/product.model.js';
import Banner from '../models/banner.model.js';
import Order from '../models/order.model.js';
import Cart from '../models/cart.model.js';
import Wishlist from '../models/wishlist.model.js';
import RefreshToken from '../models/refreshToken.model.js';
import Return from '../models/return.model.js';

import { ROLES } from '../constants/roles.js';
import { ORDER_STATUS, PAYMENT_STATUS, PAYMENT_PROVIDERS } from '../constants/orderStatus.js';
import { BANNER_PLACEMENTS } from '../constants/tags.js';

const seedDatabase = async () => {
  try {
    console.log('🌱 Starting Database Seeding...');
    await connectDB();

    // Clear existing data
    console.log('🧹 Clearing existing collections...');
    await Promise.all([
      User.deleteMany({}),
      Category.deleteMany({}),
      Brand.deleteMany({}),
      Product.deleteMany({}),
      Banner.deleteMany({}),
      Order.deleteMany({}),
      Cart.deleteMany({}),
      Wishlist.deleteMany({}),
      RefreshToken.deleteMany({}),
      Return.deleteMany({}),
    ]);

    // 1. Seed Users
    console.log('👤 Seeding Users...');
    const adminUser = await User.create({
      name: 'System Administrator',
      email: env.admin.email || 'admin@ecom.com',
      password: env.admin.password || 'Admin@123456',
      role: ROLES.ADMIN,
      phone: '+91 9999900001',
      isEmailVerified: true,
      isActive: true,
      addresses: [
        {
          recipientName: 'Admin Headquarters',
          street: '100 Tech Boulevard',
          city: 'Bengaluru',
          state: 'Karnataka',
          postalCode: '560001',
          country: 'India',
          phone: '+91 9999900001',
          isDefault: true,
        },
      ],
    });

    const sellerUser = await User.create({
      name: 'Apex Electronics Seller',
      email: 'seller@ecom.com',
      password: 'Seller@123456',
      role: ROLES.SELLER,
      phone: '+91 9888800002',
      isEmailVerified: true,
      isActive: true,
      sellerDetails: {
        storeName: 'Apex Electronics Direct',
        storeDescription: 'Premier authorized distributor of premium audio and tech equipment.',
        isVerified: true,
        businessTaxId: 'GSTIN29ABCDE1234F1Z5',
      },
      addresses: [
        {
          recipientName: 'Apex Warehouse',
          street: '42 Logistics Hub',
          city: 'Mumbai',
          state: 'Maharashtra',
          postalCode: '400001',
          country: 'India',
          phone: '+91 9888800002',
          isDefault: true,
        },
      ],
    });

    const customerUser = await User.create({
      name: 'Alex Johnson',
      email: 'customer@ecom.com',
      password: 'Customer@123456',
      role: ROLES.CUSTOMER,
      phone: '+91 9777700003',
      isEmailVerified: true,
      isActive: true,
      addresses: [
        {
          recipientName: 'Alex Johnson',
          street: '12 Sunshine Enclave, 4th Cross',
          city: 'Bengaluru',
          state: 'Karnataka',
          postalCode: '560034',
          country: 'India',
          phone: '+91 9777700003',
          isDefault: true,
        },
      ],
    });

    console.log('✅ Users Seeded: Admin, Seller, Customer');

    // 2. Seed Categories (Hierarchy)
    console.log('📁 Seeding Categories...');
    const catElectronics = await Category.create({
      name: 'Electronics',
      slug: 'electronics',
      description: 'Gadgets, smart devices, audio equipment and accessories.',
      level: 0,
      order: 1,
      image: { url: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600' },
    });

    const catAudio = await Category.create({
      name: 'Headphones & Audio',
      slug: 'headphones-audio',
      description: 'Studio monitors, wireless earbuds, and noise-cancelling headphones.',
      parentCategory: catElectronics._id,
      ancestors: [{ _id: catElectronics._id, name: catElectronics.name, slug: catElectronics.slug }],
      level: 1,
      order: 1,
      image: { url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600' },
    });

    const catFashion = await Category.create({
      name: 'Fashion & Apparel',
      slug: 'fashion-apparel',
      description: 'Curated modern fashion and everyday apparel.',
      level: 0,
      order: 2,
      image: { url: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=600' },
    });

    const catFootwear = await Category.create({
      name: 'Sneakers & Shoes',
      slug: 'sneakers-shoes',
      description: 'Athletic running shoes, luxury sneakers, and boots.',
      parentCategory: catFashion._id,
      ancestors: [{ _id: catFashion._id, name: catFashion.name, slug: catFashion.slug }],
      level: 1,
      order: 1,
      image: { url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600' },
    });

    console.log('✅ Categories Seeded');

    // 3. Seed Brands
    console.log('🏷️  Seeding Brands...');
    const brandSony = await Brand.create({
      name: 'Sony',
      slug: 'sony',
      description: 'Global pioneer in consumer electronics and audio engineering.',
      website: 'https://www.sony.com',
      logo: { url: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=200' },
    });

    const brandApple = await Brand.create({
      name: 'Apple',
      slug: 'apple',
      description: 'Innovative consumer technology, smart devices and premium acoustics.',
      website: 'https://www.apple.com',
      logo: { url: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=200' },
    });

    const brandNike = await Brand.create({
      name: 'Nike',
      slug: 'nike',
      description: 'World leader in athletic footwear, apparel and performance gear.',
      website: 'https://www.nike.com',
      logo: { url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200' },
    });

    console.log('✅ Brands Seeded');

    // 4. Seed Products
    console.log('📦 Seeding Products...');
    const productsData = [
      {
        title: 'Sony WH-1000XM5 Wireless Noise Canceling Headphones',
        slug: 'sony-wh-1000xm5-wireless-headphones',
        sku: 'SONY-WH1000XM5-BLK',
        description:
          'Industry-leading noise canceling with two processors and 8 microphones. Magnificent audio engineered to perfection with 30-hour battery life.',
        brand: brandSony._id,
        category: catAudio._id,
        price: 29990,
        discountPrice: 26990,
        stock: 50,
        soldCount: 142,
        seller: sellerUser._id,
        isFeatured: true,
        images: [
          { url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800', isPrimary: true },
          { url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800', isPrimary: false },
        ],
        variants: [
          {
            sku: 'SONY-WH1000XM5-BLK',
            name: 'Midnight Black',
            price: 26990,
            stock: 30,
            attributes: { color: 'Black' },
          },
          {
            sku: 'SONY-WH1000XM5-SLV',
            name: 'Platinum Silver',
            price: 26990,
            stock: 20,
            attributes: { color: 'Silver' },
          },
        ],
        specifications: [
          { key: 'Driver Unit', value: '30mm, dome type (CCAW Voice coil)' },
          { key: 'Battery Life', value: 'Up to 30 hours with ANC' },
          { key: 'Bluetooth Version', value: 'Bluetooth 5.2' },
        ],
        ratings: { average: 4.8, count: 85 },
        reviews: [
          {
            user: customerUser._id,
            rating: 5,
            reviewText: 'Outstanding sound quality and the ANC is unbeatable on flights!',
          },
        ],
      },
      {
        title: 'Apple AirPods Max - Space Gray',
        slug: 'apple-airpods-max-space-gray',
        sku: 'APPL-AIRPODS-MAX-GRY',
        description:
          'High-fidelity audio with computational acoustics. Active Noise Cancellation with Transparency mode and spatial audio.',
        brand: brandApple._id,
        category: catAudio._id,
        price: 59900,
        discountPrice: 54900,
        stock: 25,
        soldCount: 98,
        seller: sellerUser._id,
        isFeatured: true,
        images: [
          { url: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800', isPrimary: true },
        ],
        variants: [
          {
            sku: 'APPL-AIRPODS-MAX-GRY',
            name: 'Space Gray',
            price: 54900,
            stock: 15,
            attributes: { color: 'Space Gray' },
          },
          {
            sku: 'APPL-AIRPODS-MAX-SLV',
            name: 'Silver',
            price: 54900,
            stock: 10,
            attributes: { color: 'Silver' },
          },
        ],
        specifications: [
          { key: 'Chip', value: 'Apple H1 headphone chip (each ear cup)' },
          { key: 'Sensors', value: 'Optical sensor, Position sensor, Case-detect sensor' },
        ],
        ratings: { average: 4.7, count: 62 },
      },
      {
        title: 'Nike Air Max 270 React Sneakers',
        slug: 'nike-air-max-270-react-sneakers',
        sku: 'NIKE-AM270-RED',
        description:
          'Nike highest Air unit yet meets lightweight Nike React foam for unbelievable cushioning that will keep you going all day.',
        brand: brandNike._id,
        category: catFootwear._id,
        price: 13995,
        discountPrice: 11995,
        stock: 40,
        soldCount: 230,
        seller: sellerUser._id,
        isFeatured: true,
        images: [
          { url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800', isPrimary: true },
        ],
        variants: [
          {
            sku: 'NIKE-AM270-UK8',
            name: 'Size UK 8 / US 9',
            price: 11995,
            stock: 20,
            attributes: { size: 'UK 8' },
          },
          {
            sku: 'NIKE-AM270-UK9',
            name: 'Size UK 9 / US 10',
            price: 11995,
            stock: 20,
            attributes: { size: 'UK 9' },
          },
        ],
        specifications: [
          { key: 'Sole Material', value: 'Rubber' },
          { key: 'Closure', value: 'Lace-Up' },
        ],
        ratings: { average: 4.6, count: 110 },
      },
    ];

    const createdProducts = await Product.create(productsData);
    console.log(`✅ ${createdProducts.length} Products Seeded`);

    // 5. Seed Banners
    console.log('🎨 Seeding Banners...');
    await Banner.create([
      {
        title: 'Festival Mega Sale — Up to 40% Off Premium Audio',
        subtitle: 'Immerse in crystal acoustics with Sony and Apple audio gear.',
        placement: BANNER_PLACEMENTS.HERO,
        priority: 10,
        image: { url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1600' },
        linkUrl: '/products?category=' + catAudio._id,
        isActive: true,
      },
      {
        title: 'Nike Performance Running Drop',
        subtitle: 'Unstoppable cushion and street agility.',
        placement: BANNER_PLACEMENTS.SECTION,
        priority: 5,
        image: { url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200' },
        linkUrl: '/products?brand=' + brandNike._id,
        isActive: true,
      },
    ]);
    console.log('✅ Banners Seeded');

    // 6. Seed Sample Order
    console.log('📑 Seeding Sample Order...');
    const sampleProduct = createdProducts[0];
    const orderNumber = `ORD-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-1001`;

    await Order.create({
      orderNumber,
      user: customerUser._id,
      items: [
        {
          product: sampleProduct._id,
          variantSku: sampleProduct.variants[0].sku,
          title: sampleProduct.title,
          image: sampleProduct.images[0].url,
          price: sampleProduct.discountPrice || sampleProduct.price,
          quantity: 1,
          seller: sellerUser._id,
          subtotal: sampleProduct.discountPrice || sampleProduct.price,
        },
      ],
      shippingAddress: customerUser.addresses[0],
      payment: {
        provider: PAYMENT_PROVIDERS.RAZORPAY,
        status: PAYMENT_STATUS.PAID,
        razorpayOrderId: 'order_seed_rzp_12345',
        razorpayPaymentId: 'pay_seed_rzp_67890',
        paidAt: new Date(),
      },
      pricing: {
        itemsTotal: 26990,
        shippingFee: 0,
        tax: 4858,
        discount: 0,
        grandTotal: 31848,
      },
      orderStatus: ORDER_STATUS.DELIVERED,
      statusHistory: [
        { status: ORDER_STATUS.PENDING, timestamp: new Date(Date.now() - 4 * 86400000), note: 'Order placed' },
        { status: ORDER_STATUS.CONFIRMED, timestamp: new Date(Date.now() - 3 * 86400000), note: 'Payment verified' },
        { status: ORDER_STATUS.SHIPPED, timestamp: new Date(Date.now() - 2 * 86400000), note: 'Shipped via Bluedart' },
        { status: ORDER_STATUS.DELIVERED, timestamp: new Date(Date.now() - 1 * 86400000), note: 'Delivered successfully' },
      ],
      trackingNumber: 'BLUEDART-IND-998877',
    });

    console.log('✅ Sample Order Seeded');

    console.log('\n====================================================');
    console.log('🎉 Database Seeding Completed Successfully!');
    console.log('====================================================');
    console.log('Credentials Summary:');
    console.log(`👑 Admin:    ${env.admin.email || 'admin@ecom.com'} / ${env.admin.password || 'Admin@123456'}`);
    console.log('💼 Seller:   seller@ecom.com / Seller@123456');
    console.log('🛍️  Customer: customer@ecom.com / Customer@123456');
    console.log('====================================================\n');

    process.exit(0);
  } catch (err) {
    console.error('❌ Seeding Failed:', err);
    process.exit(1);
  }
};

seedDatabase();
