import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    product_title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: "",
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    quantity: {
      type: Number,
      default: 1,
      min: 0,
    },
    year_of_manufacture: {
      type: String,
      default: "",
    },
    model: {
      type: String,
      default: "",
    },
    brand: {
      type: String,
      default: "",
    },
    weight: {
      type: Number,
      default: 0,
      min: 0,
    },
    dimensions: {
      length: { type: Number, default: 0 },
      width: { type: Number, default: 0 },
      height: { type: Number, default: 0 },
    },
    material: {
      type: String,
      default: "",
    },
    color: {
      type: String,
      default: "",
    },
    original_packaging: {
      type: Boolean,
      default: false,
    },
    manual_included: {
      type: Boolean,
      default: false,
    },
    working_condition_description: {
      type: String,
      default: "",
    },
    condition: {
      type: String,
      enum: ["New", "Like New", "Used", "Refurbished"],
      default: "Used",
    },
    status: {
      type: String,
      enum: ["Available", "Sold"],
      default: "Available",
    },
    category: {
      type: String,
      enum: [
        "Furniture",
        "Clothes",
        "Electronics",
        "Beddings",
        "Wearables",
        "Home Decor",
        "Study Material",
        "Kitchen Appliances",
      ],
      required: true,
    },
    image: {
      type: String,
      default: "",
    },
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    seller_name: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);
