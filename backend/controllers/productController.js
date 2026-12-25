import Product from "../models/Product.js";

const VALID_CATEGORIES = [
  "Furniture",
  "Clothes",
  "Electronics",
  "Beddings",
  "Wearables",
  "Home Decor",
  "Study Material",
  "Kitchen Appliances",
];

const VALID_STATUSES = ["Available", "Sold"];
const VALID_CONDITIONS = ["New", "Like New", "Used", "Refurbished"];

const CATEGORY_MAP = VALID_CATEGORIES.reduce((acc, cat) => {
  acc[cat.toLowerCase()] = cat;
  acc[cat.toLowerCase().replace(/\s+/g, "_")] = cat;
  return acc;
}, {});

function normalizeCategory(raw) {
  if (!raw) return null;
  const decoded = decodeURIComponent(String(raw)).trim().toLowerCase();
  return CATEGORY_MAP[decoded] || CATEGORY_MAP[decoded.replace(/\s+/g, "_")] || null;
}

const isValidObjectId = (id) => typeof id === "string" && /^[0-9a-fA-F]{24}$/.test(id);

export const createProduct = async (req, res) => {
  try {
    const normalizedCategory = normalizeCategory(req.body?.category);
    if (!normalizedCategory) {
      return res.status(400).json({
        success: false,
        error: `Invalid category. Must be one of: ${VALID_CATEGORIES.join(", ")}`,
      });
    }

    const productData = {
      ...req.body,
      category: normalizedCategory,
      seller: req.user._id,
      seller_name: req.user.display_name,
    };

    const product = new Product(productData);
    await product.save();

    return res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: product,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      error: error.message,
    });
  }
};

export const getAllProducts = async (req, res) => {
  try {
    const {
      category,
      status,
      condition,
      minPrice,
      maxPrice,
      brand,
      color,
      page = 1,
      limit = 50,
    } = req.query;

    const filter = {};

    if (category) {
      const normalized = normalizeCategory(category);
      if (!normalized) {
        return res.status(400).json({
          success: false,
          error: `Invalid category. Must be one of: ${VALID_CATEGORIES.join(", ")}`,
        });
      }
      filter.category = normalized;
    }

    if (status) {
      if (!VALID_STATUSES.includes(status)) {
        return res.status(400).json({
          success: false,
          error: `Invalid status. Must be one of: ${VALID_STATUSES.join(", ")}`,
        });
      }
      filter.status = status;
    }

    if (condition) {
      if (!VALID_CONDITIONS.includes(condition)) {
        return res.status(400).json({
          success: false,
          error: `Invalid condition. Must be one of: ${VALID_CONDITIONS.join(", ")}`,
        });
      }
      filter.condition = condition;
    }

    if (brand) filter.brand = { $regex: brand, $options: "i" };
    if (color) filter.color = { $regex: color, $options: "i" };

    if (minPrice !== undefined && minPrice !== "" || maxPrice !== undefined && maxPrice !== "") {
      filter.price = {};
      if (minPrice !== undefined && minPrice !== "") filter.price.$gte = Number(minPrice);
      if (maxPrice !== undefined && maxPrice !== "") filter.price.$lte = Number(maxPrice);
    }

    const pageNum = Math.max(1, Number(page) || 1);
    const limitNum = Math.min(200, Math.max(1, Number(limit) || 50));
    const skip = (pageNum - 1) * limitNum;

    const [products, total] = await Promise.all([
      Product.find(filter).sort({ createdAt: -1 }).limit(limitNum).skip(skip),
      Product.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      count: products.length,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
      data: products,
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      error: err.message,
    });
  }
};

export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        error: "Invalid product ID format",
      });
    }

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({
        success: false,
        error: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: product,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        error: "Invalid product ID format",
      });
    }

    const existing = await Product.findById(id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        error: "Product not found",
      });
    }

    if (existing.seller.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        error: "Unauthorized: You can only update your own listings",
      });
    }

    const updates = { ...req.body };
    delete updates.seller;
    delete updates.seller_name;

    if (updates.category) {
      const normalized = normalizeCategory(updates.category);
      if (!normalized) {
        return res.status(400).json({
          success: false,
          error: `Invalid category. Must be one of: ${VALID_CATEGORIES.join(", ")}`,
        });
      }
      updates.category = normalized;
    }

    const product = await Product.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    return res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: product,
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      error: err.message,
    });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        error: "Invalid product ID format",
      });
    }

    const existing = await Product.findById(id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        error: "Product not found",
      });
    }

    if (existing.seller.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        error: "Unauthorized: You can only delete your own listings",
      });
    }

    await Product.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Product deleted successfully",
      data: {},
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

export const getProductsByUser = async (req, res) => {
  try {
    const userId = req.user._id;
    const products = await Product.find({ seller: userId }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

export const searchProducts = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q || !String(q).trim()) {
      return res.status(400).json({
        success: false,
        error: "Search query is required",
      });
    }

    const safeQ = String(q).trim();
    const products = await Product.find({
      $or: [
        { product_title: { $regex: safeQ, $options: "i" } },
        { description: { $regex: safeQ, $options: "i" } },
        { brand: { $regex: safeQ, $options: "i" } },
        { model: { $regex: safeQ, $options: "i" } },
        { category: { $regex: safeQ, $options: "i" } },
      ],
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

export const getProductsByCategory = async (req, res) => {
  try {
    const normalized = normalizeCategory(req.params.category);
    if (!normalized) {
      return res.status(400).json({
        success: false,
        error: `Invalid category. Must be one of: ${VALID_CATEGORIES.join(", ")}`,
      });
    }

    const products = await Product.find({ category: normalized }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

export const updateProductStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body || {};

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        error: "Invalid product ID format",
      });
    }

    if (!status || !VALID_STATUSES.includes(status)) {
      return res.status(400).json({
        success: false,
        error: "Status must be either 'Available' or 'Sold'",
      });
    }

    const existing = await Product.findById(id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        error: "Product not found",
      });
    }

    if (existing.seller.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        error: "Unauthorized: You can only update your own listings",
      });
    }

    const product = await Product.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );

    return res.status(200).json({
      success: true,
      message: `Product status updated to ${status}`,
      data: product,
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      error: err.message,
    });
  }
};
