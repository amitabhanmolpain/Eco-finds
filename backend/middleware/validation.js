export const validateProduct = (req, res, next) => {
  const { product_title, price, quantity, weight, condition, category } = req.body || {};
  const errors = [];

  if (!product_title || !String(product_title).trim()) {
    errors.push("product_title is required");
  }
  if (price === undefined || price === "" || Number(price) < 0) {
    errors.push("price must be a non-negative number");
  }
  if (quantity !== undefined && Number(quantity) < 0) {
    errors.push("quantity must be non-negative");
  }
  if (weight !== undefined && Number(weight) < 0) {
    errors.push("weight must be non-negative");
  }

  const validConditions = ["New", "Like New", "Used", "Refurbished"];
  if (condition && !validConditions.includes(condition)) {
    errors.push(`condition must be one of: ${validConditions.join(", ")}`);
  }

  const validCategories = [
    "Furniture",
    "Clothes",
    "Electronics",
    "Beddings",
    "Wearables",
    "Home Decor",
    "Study Material",
    "Kitchen Appliances",
  ];
  if (!category || !validCategories.includes(category)) {
    errors.push(`category must be one of: ${validCategories.join(", ")}`);
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  next();
};
