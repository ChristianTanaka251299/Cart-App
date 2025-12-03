// controllers/checkoutController.js

import Product from "../models/Product.js";

// @desc    Process checkout
// @route   POST /api/checkout
export const processCheckout = async (req, res) => {
  try {
    const { items } = req.body; // items = [{ productId, quantity }]

    if (!items || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Cart is empty",
      });
    }

    // Validate and update stock for each item
    const updatePromises = items.map(async (item) => {
      const product = await Product.findById(item.productId);

      if (!product) {
        throw new Error(`Product ${item.productId} not found`);
      }

      if (product.stock < item.quantity) {
        throw new Error(
          `Insufficient stock for ${product.name}. Available: ${product.stock}, Requested: ${item.quantity}`
        );
      }

      // Reduce stock
      product.stock -= item.quantity;
      await product.save();

      return {
        productId: product._id,
        name: product.name,
        quantity: item.quantity,
        price: product.price,
        newStock: product.stock,
      };
    });

    const updatedProducts = await Promise.all(updatePromises);

    // Calculate total
    const total = items.reduce((sum, item) => {
      const product = updatedProducts.find(
        (p) => p.productId.toString() === item.productId
      );
      return sum + product.price * item.quantity;
    }, 0);

    res.status(200).json({
      success: true,
      message: "Checkout successful",
      data: {
        items: updatedProducts,
        total: total,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Checkout failed",
    });
  }
};
