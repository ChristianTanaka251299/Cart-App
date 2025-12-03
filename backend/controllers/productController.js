import Product from "../models/Product.js";

export const createProduct = async (req, res) => {
  try {
    const { name, price, stock } = req.body;

    // Validation dengan error message yang lebih detail
    if (!name || !price) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        details: {
          missing: [
            !name && "Product name is required",
            !price && "Price is required",
          ].filter(Boolean),
        },
      });
    }

    // Validate price
    if (Number(price) <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid price",
        details: {
          error: "Price must be greater than 0",
        },
      });
    }

    // Validate stock
    if (stock && Number(stock) < 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid stock",
        details: {
          error: "Stock cannot be negative",
        },
      });
    }

    // Get image path if uploaded
    let imagePath = null;
    if (req.file) {
      imagePath = `${req.protocol}://${req.get("host")}/uploads/${
        req.file.filename
      }`;
    }

    const product = await Product.create({
      name,
      price: Number(price),
      stock: Number(stock) || 0,
      image: imagePath,
    });

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: product,
    });
  } catch (error) {
    console.error("Error in createProduct:", error);

    // MongoDB validation errors
    if (error.name === "ValidationError") {
      const errors = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        details: {
          errors,
        },
      });
    }

    // Duplicate key error
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Duplicate product",
        details: {
          error: "A product with this name already exists",
        },
      });
    }

    res.status(500).json({
      success: false,
      message: "Server error",
      details: {
        error: error.message,
      },
    });
  }
};

// Export other functions...
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find({ isActive: true }).sort({
      createdAt: -1,
    });
    res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};
