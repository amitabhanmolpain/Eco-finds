import Order from "../models/Order.js";

const isValidObjectId = (id) => typeof id === "string" && /^[0-9a-fA-F]{24}$/.test(id);

export const createOrder = async (req, res) => {
  try {
    const { items, address, total_amount } = req.body || {};
    const buyerId = req.user._id;
    const buyerName = req.user.display_name;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        error: "Order must contain at least one item",
      });
    }

    if (!address || !address.street || !address.city || !address.state || !address.postal_code) {
      return res.status(400).json({
        success: false,
        error: "Complete address is required",
      });
    }

    if (!total_amount || Number(total_amount) <= 0) {
      return res.status(400).json({
        success: false,
        error: "Valid total amount is required",
      });
    }

    const orderData = {
      buyer: buyerId,
      buyer_name: buyerName,
      items: items.map((item) => ({
        product_id: item._id || item.product_id || item.id || null,
        product_title: item.product_title || item.title || "Item",
        price: Number(item.price) || 0,
        quantity: Number(item.quantity) || 1,
        category: item.category || "Essentials",
        seller_id: item.seller || item.seller_id || null,
        seller_name: item.seller_name || "EcoFinds Seller",
        image: item.image || "",
      })),
      total_amount: Number(total_amount),
      address,
      payment_status: "Completed",
      status: "Confirmed",
    };

    const order = new Order(orderData);
    await order.save();

    return res.status(201).json({
      success: true,
      message: "Order created successfully",
      data: order,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      error: error.message,
    });
  }
};

export const getUserOrders = async (req, res) => {
  try {
    const buyerId = req.user._id;
    const orders = await Order.find({ buyer: buyerId }).sort({ order_date: -1 });

    return res.status(200).json({
      success: true,
      count: orders.length,
      data: orders,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

export const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        error: "Invalid order ID format",
      });
    }

    const order = await Order.findById(id).populate("buyer", "display_name email");
    if (!order) {
      return res.status(404).json({
        success: false,
        error: "Order not found",
      });
    }

    if (order.buyer._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        error: "Unauthorized: You can only view your own orders",
      });
    }

    return res.status(200).json({
      success: true,
      data: order,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

export const cancelOrder = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        error: "Invalid order ID format",
      });
    }

    const order = await Order.findById(id);
    if (!order) {
      return res.status(404).json({
        success: false,
        error: "Order not found",
      });
    }

    if (order.buyer.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        error: "Unauthorized: You can only cancel your own orders",
      });
    }

    if (!["Pending", "Confirmed"].includes(order.status)) {
      return res.status(400).json({
        success: false,
        error: `Cannot cancel order with status: ${order.status}`,
      });
    }

    order.status = "Cancelled";
    await order.save();

    return res.status(200).json({
      success: true,
      message: "Order cancelled successfully",
      data: order,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      error: error.message,
    });
  }
};
