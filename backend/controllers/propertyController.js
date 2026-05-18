const { Property, Favorite } = require('../models');
const { Op } = require('sequelize');

// @desc    Get all properties (with searching, filtering, and pagination)
// @route   GET /api/properties
// @access  Public
exports.getAllProperties = async (req, res, next) => {
  try {
    const { 
      search, 
      category, 
      status, 
      minPrice, 
      maxPrice, 
      location, 
      verified,
      page = 1, 
      limit = 10 
    } = req.query;

    const whereClause = {};

    // Search query (title, description, location)
    if (search) {
      whereClause[Op.or] = [
        { title: { [Op.iLike]: `%${search}%` } },
        { description: { [Op.iLike]: `%${search}%` } },
        { location: { [Op.iLike]: `%${search}%` } }
      ];
    }

    // Filters
    if (category) {
      whereClause.category = category;
    }

    if (status) {
      whereClause.status = status;
    }

    if (location) {
      whereClause.location = { [Op.iLike]: `%${location}%` };
    }

    if (verified !== undefined) {
      whereClause.verified = verified === 'true';
    }

    // Price range
    if (minPrice || maxPrice) {
      whereClause.price = {};
      if (minPrice) whereClause.price[Op.gte] = parseFloat(minPrice);
      if (maxPrice) whereClause.price[Op.lte] = parseFloat(maxPrice);
    }

    // Pagination
    const offset = (parseInt(page, 10) - 1) * parseInt(limit, 10);
    const parsedLimit = parseInt(limit, 10);

    const { count, rows } = await Property.findAndCountAll({
      where: whereClause,
      limit: parsedLimit,
      offset,
      order: [['created_at', 'DESC']]
    });

    return res.status(200).json({
      success: true,
      count,
      totalPages: Math.ceil(count / parsedLimit),
      currentPage: parseInt(page, 10),
      properties: rows
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single property details
// @route   GET /api/properties/:id
// @access  Public
exports.getPropertyById = async (req, res, next) => {
  try {
    const property = await Property.findByPk(req.params.id);

    if (!property) {
      return res.status(404).json({ message: 'Property listing not found.' });
    }

    return res.status(200).json(property);
  } catch (error) {
    next(error);
  }
};

// @desc    Create new property listing (Admin only)
// @route   POST /api/properties
// @access  Private/Admin
exports.createProperty = async (req, res, next) => {
  try {
    const {
      title,
      description,
      category,
      price,
      period,
      location,
      address,
      images,
      videos,
      features,
      verified
    } = req.body;

    if (!title || !description || !category || !price || !period || !location || !address) {
      return res.status(400).json({ message: 'All primary fields (title, description, category, price, period, location, address) are required.' });
    }

    // Ensure pricing is parsed correctly
    const parsedPrice = parseFloat(price);
    if (isNaN(parsedPrice) || parsedPrice < 0) {
      return res.status(400).json({ message: 'Price must be a positive number.' });
    }

    // Process images and features arrays if they arrive as strings
    const processedImages = typeof images === 'string' ? JSON.parse(images) : (images || []);
    const processedVideos = typeof videos === 'string' ? JSON.parse(videos) : (videos || []);
    const processedFeatures = typeof features === 'string' ? JSON.parse(features) : (features || []);

    const property = await Property.create({
      title,
      description,
      category,
      status: 'Available',
      price: parsedPrice,
      period,
      location,
      address,
      images: processedImages,
      videos: processedVideos,
      features: processedFeatures,
      verified: verified === true || verified === 'true'
    });

    return res.status(201).json({
      message: 'Property listing created successfully.',
      property
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update property listing (Admin only)
// @route   PUT /api/properties/:id
// @access  Private/Admin
exports.updateProperty = async (req, res, next) => {
  try {
    const property = await Property.findByPk(req.params.id);

    if (!property) {
      return res.status(404).json({ message: 'Property listing not found.' });
    }

    const {
      title,
      description,
      category,
      status,
      price,
      period,
      location,
      address,
      images,
      videos,
      features,
      verified
    } = req.body;

    if (title) property.title = title;
    if (description) property.description = description;
    if (category) property.category = category;
    if (status) property.status = status;
    if (period) property.period = period;
    if (location) property.location = location;
    if (address) property.address = address;

    if (price !== undefined) {
      const parsedPrice = parseFloat(price);
      if (isNaN(parsedPrice) || parsedPrice < 0) {
        return res.status(400).json({ message: 'Price must be a positive number.' });
      }
      property.price = parsedPrice;
    }

    if (images !== undefined) {
      property.images = typeof images === 'string' ? JSON.parse(images) : images;
    }
    if (videos !== undefined) {
      property.videos = typeof videos === 'string' ? JSON.parse(videos) : videos;
    }
    if (features !== undefined) {
      property.features = typeof features === 'string' ? JSON.parse(features) : features;
    }
    if (verified !== undefined) {
      property.verified = verified === true || verified === 'true';
    }

    await property.save();

    return res.status(200).json({
      message: 'Property listing updated successfully.',
      property
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete property listing (Admin only)
// @route   DELETE /api/properties/:id
// @access  Private/Admin
exports.deleteProperty = async (req, res, next) => {
  try {
    const property = await Property.findByPk(req.params.id);

    if (!property) {
      return res.status(404).json({ message: 'Property listing not found.' });
    }

    await property.destroy();

    return res.status(200).json({ message: 'Property listing deleted successfully.' });
  } catch (error) {
    next(error);
  }
};

// @desc    Verify property listing toggle (Admin only)
// @route   PUT /api/properties/:id/verify
// @access  Private/Admin
exports.verifyProperty = async (req, res, next) => {
  try {
    const property = await Property.findByPk(req.params.id);

    if (!property) {
      return res.status(404).json({ message: 'Property listing not found.' });
    }

    property.verified = !property.verified;
    await property.save();

    return res.status(200).json({
      message: `Property verification status updated to ${property.verified}.`,
      property
    });
  } catch (error) {
    next(error);
  }
};
