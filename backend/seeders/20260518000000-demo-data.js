'use strict';
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Generate UUIDs for users so we can link them
    const adminId = uuidv4();
    const userId = uuidv4();
    
    // Hash passwords
    const salt = await bcrypt.genSalt(10);
    const adminPassword = await bcrypt.hash('SetAdmin2026!', salt);
    const userPassword = await bcrypt.hash('SetUser2026!', salt);

    // Insert Users
    await queryInterface.bulkInsert('users', [
      {
        id: adminId,
        name: 'Set Admin',
        email: 'admin@houseofset.com',
        password: adminPassword,
        phone_number: '+2348031234567',
        role: 'Admin',
        is_verified: true,
        avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: userId,
        name: 'Taye Balogun',
        email: 'user@houseofset.com',
        password: userPassword,
        phone_number: '+2348123456789',
        role: 'User',
        is_verified: true,
        avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
        created_at: new Date(),
        updated_at: new Date()
      }
    ], {});

    // Insert Properties in Plateau State
    const properties = [
      {
        id: uuidv4(),
        title: 'Luxurious 5-Bedroom Mansion with Pool',
        description: 'Set in the elite Rayfield residential area in Jos, this breathtaking architectural marvel offers unparalleled luxury living. Featuring 5 ensuite bedrooms, a sparkling private swimming pool, smart home automation, 24/7 solar inverter fallback system, dedicated electric fence, separate boys quarters, and exquisite Italian marble finishings. Perfect for high-profile buyers seeking security and comfort in Jos.',
        category: 'House',
        status: 'Available',
        price: 185000000.00,
        period: 'Outright',
        location: 'Rayfield, Jos',
        address: 'Plot 42, Rayfield Pipeline Road, Jos South, Plateau State',
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
        ]),
        videos: JSON.stringify([]),
        features: JSON.stringify(['Swimming Pool', 'Smart Automation', 'Solar System', '24/7 Security', 'Boys Quarters', 'CCTV']),
        verified: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        title: 'Gold Premium 3-Bedroom Shortlet Apartment',
        description: 'Indulge in a 5-star lodging experience at our Gold Shortlet in Bukuru, Jos. Fully furnished with high-end luxury interiors, a chef-curated kitchen, ultra-high-speed unlimited WiFi, fully subscribed DStv Explorer, private parking, and guaranteed round-the-clock light and security. Ideal for business executives, diaspora holidaymakers, and premium staycations.',
        category: 'Shortlet',
        status: 'Available',
        price: 75000.00,
        period: 'Daily',
        location: 'Bukuru, Jos',
        address: '14 Set Close, off Rayfield-Bukuru Road, Jos, Plateau State',
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80'
        ]),
        videos: JSON.stringify([]),
        features: JSON.stringify(['24/7 Power', 'Unlimited WiFi', 'DSTV Explora', 'Private Chef Optional', 'Secured Estate', 'Air Conditioning']),
        verified: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        title: '15-Hectare Fertile Farmland for Lease',
        description: 'Prime agricultural land situated in the highly fertile Lamingo valley, Jos East. Perfect for large-scale potato, tomato, and exotic vegetable cultivation. The plot features direct river boundaries enabling low-cost gravity-based irrigation all year round, fertile volcanic soil typical of the Plateau, and an existing secure storage barn and farmhands quarters.',
        category: 'Farmland',
        status: 'Available',
        price: 1500000.00,
        period: 'Yearly',
        location: 'Lamingo, Jos',
        address: 'Lamingo Agricultural Zone, near Lamingo Dam, Jos East, Plateau State',
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80'
        ]),
        videos: JSON.stringify([]),
        features: JSON.stringify(['River Boundary', 'Fertile Soil', 'Storage Barn', 'Road Accessible', 'Farmhands Quarters']),
        verified: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        title: 'Commercial Plot of Land on Rayfield Road',
        description: 'Rare opportunity to acquire a prime commercial property on the highly trafficked main Rayfield road, Anglo-Jos. Strategically situated between major banks and shopping complexes, this flat dry plot measures approximately 1,800 square meters. Ideal for shopping malls, office complex complexes, luxury restaurants, or filling stations. Title documents (C of O) fully verified.',
        category: 'Land',
        status: 'Available',
        price: 55000000.00,
        period: 'Outright',
        location: 'Anglo-Jos, Jos',
        address: 'Plot 108, Rayfield Road, Anglo-Jos, Jos North, Plateau State',
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1599740831114-550a25e2197d?auto=format&fit=crop&w=1200&q=80'
        ]),
        videos: JSON.stringify([]),
        features: JSON.stringify(['Main Road Access', 'Certificate of Occupancy', 'Dry Flat Ground', 'Electricity Grid Connection', 'High Foot-Traffic']),
        verified: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        title: 'Executive 3-Bedroom Serviced Apartment',
        description: 'Immaculately constructed serviced apartment located in a serene, quiet residential enclave in Tudun Wada, Jos. Features standard modern sizing, a huge fully-fitted kitchen, premium porcelain tiles, high-pressure hot/cold showers, individual backup inverters, and dedicated compound estate security officers.',
        category: 'Apartment',
        status: 'Available',
        price: 1800000.00,
        period: 'Yearly',
        location: 'Tudun Wada, Jos',
        address: 'Block B, Liberty Court, Tudun Wada, Jos North, Plateau State',
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80'
        ]),
        videos: JSON.stringify([]),
        features: JSON.stringify(['24/7 Security Guard', 'Dedicated Inverter', 'Serviced Packing', 'Fitted Kitchen', 'Water Treatment']),
        verified: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        title: 'Hillside Luxury Vacation Stay Villa',
        description: 'Overlooking the majestic rocky hills of Lamingo, this stunning vacation villa blends contemporary architecture with the breathtaking landscape of Jos. Enjoy panoramic hilltop views from the infinite open terrace, an outdoor stone fireplace, fully detached guest chalets, premium entertainment lounge, and complete absolute privacy.',
        category: 'Vacation',
        status: 'Available',
        price: 130000000.00,
        period: 'Outright',
        location: 'Lamingo, Jos',
        address: 'Hillview Estate, adjacent Lamingo Golf Course, Jos, Plateau State',
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=1200&q=80'
        ]),
        videos: JSON.stringify([]),
        features: JSON.stringify(['Hilltop Views', 'Infinite Terrace', 'Stone Fireplace', 'Guest Chalets', 'High Security', 'Fully Furnished']),
        verified: true,
        created_at: new Date(),
        updated_at: new Date()
      }
    ];

    await queryInterface.bulkInsert('properties', properties, {});
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('users', null, {});
    await queryInterface.bulkDelete('properties', null, {});
  }
};
