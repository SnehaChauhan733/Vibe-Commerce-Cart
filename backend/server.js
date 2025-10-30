const express = require("express");
const cors = require("cors");
const path = require("path");
const axios = require("axios");
const {
  getCurrentUser,
  getUserCart,
  updateUserCart,
  updateUser,
} = require("./utils/db");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const FAKE_STORE_API = "https://fakestoreapi.com/products";

// ✅ Serve static images from frontend/public/images folder
app.use("/images", express.static(path.join(__dirname, "public/images")));

// Helper function to handle errors
const handleError = (res, error, statusCode = 500, message = "Internal server error") => {
  console.error("Error:", error);
  res.status(statusCode).json({
    success: false,
    message: message,
    error: process.env.NODE_ENV === "development" ? error.message : undefined,
  });
};

// ✅ Products API - Fetch from Fake Store API
app.get("/api/products", async (req, res) => {
  try {
    // Set timeout for axios request
    const response = await axios.get(FAKE_STORE_API, {
      timeout: 10000, // 10 second timeout
    });
    
    if (!response.data || !Array.isArray(response.data)) {
      return handleError(res, new Error("Invalid response from Fake Store API"), 502, "Invalid data received from product API");
    }
    
    // Transform Fake Store API data to match our format
    const products = response.data.map((product) => ({
      id: product.id,
      name: product.title,
      price: Math.round(product.price * 100), // Convert to cents/paise for consistency
      image: product.image,
      description: product.description,
      category: product.category,
    }));

    res.json({
      success: true,
      data: products,
    });
  } catch (error) {
    if (error.code === 'ECONNABORTED') {
      handleError(res, error, 504, "Product API request timeout. Please try again later.");
    } else if (error.code === 'ENOTFOUND' || error.code === 'ECONNREFUSED') {
      handleError(res, error, 503, "Cannot connect to product API. Please check your internet connection.");
    } else {
      handleError(res, error, 500, "Failed to fetch products from Fake Store API");
    }
  }
});

// ➕ Add item to cart with user persistence
app.post("/api/cart", async (req, res) => {
  try {
    const { productId, qty = 1 } = req.body;

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: "Product ID is required",
      });
    }

    // Fetch product from Fake Store API
    let product;
    try {
      const response = await axios.get(`${FAKE_STORE_API}/${productId}`);
      product = {
        id: response.data.id,
        name: response.data.title,
        price: Math.round(response.data.price * 100),
        image: response.data.image,
      };
    } catch (error) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // Get current user and cart
    const user = getCurrentUser();
    let cart = getUserCart(user.id);

    // Check if product already exists in cart
    const existingItem = cart.find((item) => item.productId === productId);
    if (existingItem) {
      existingItem.qty += qty;
    } else {
      cart.push({
        productId,
        qty,
        name: product.name,
        price: product.price,
        image: product.image,
      });
    }

    // Update cart in database
    updateUserCart(user.id, cart);

    res.json({
      success: true,
      message: "Item added to cart",
      data: { cart, total: cart.reduce((sum, item) => sum + item.price * item.qty, 0) },
    });
  } catch (error) {
    handleError(res, error, 500, "Failed to add item to cart");
  }
});

// ❌ Remove item from cart
app.delete("/api/cart/:id", (req, res) => {
  try {
    const productId = parseInt(req.params.id);

    if (isNaN(productId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
    }

    const user = getCurrentUser();
    let cart = getUserCart(user.id);

    cart = cart.filter((item) => item.productId !== productId);
    updateUserCart(user.id, cart);

    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    res.json({
      success: true,
      message: "Item removed from cart",
      data: { cart, total },
    });
  } catch (error) {
    handleError(res, error, 500, "Failed to remove item from cart");
  }
});

// 🛍️ Get full cart + total
app.get("/api/cart", (req, res) => {
  try {
    const user = getCurrentUser();
    const cart = getUserCart(user.id);
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    res.json({
      success: true,
      data: { cart, total },
    });
  } catch (error) {
    handleError(res, error, 500, "Failed to fetch cart");
  }
});

// 💳 Mock checkout with user data persistence
app.post("/api/checkout", (req, res) => {
  try {
    const { name, email, cartItems } = req.body;

    if (!cartItems || cartItems.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Cart is empty",
      });
    }

    const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
    
    const user = getCurrentUser();
    
    // Update user info if provided
    if (name || email) {
      updateUser(user.id, {
        name: name || user.name,
        email: email || user.email,
      });
    }

    // Create receipt
    const receipt = {
      total,
      timestamp: new Date().toISOString(),
      orderId: `ORD-${Date.now()}`,
      itemsCount: cartItems.length,
    };

    // Clear cart after checkout
    updateUserCart(user.id, []);

    res.json({
      success: true,
      message: "Checkout successful",
      data: { receipt },
    });
  } catch (error) {
    handleError(res, error, 500, "Failed to process checkout");
  }
});

// 👤 Get current user info
app.get("/api/user", (req, res) => {
  try {
    const user = getCurrentUser();
    const { cart, ...userInfo } = user;
    res.json({
      success: true,
      data: userInfo,
    });
  } catch (error) {
    handleError(res, error, 500, "Failed to fetch user data");
  }
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Server is healthy",
    timestamp: new Date().toISOString(),
  });
});

// Root endpoint
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Backend is running...",
    endpoints: {
      health: "/api/health",
      products: "/api/products",
      cart: "/api/cart",
      checkout: "/api/checkout",
      user: "/api/user",
    },
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Endpoint not found",
  });
});

// Global error handler
app.use((err, req, res, next) => {
  handleError(res, err, 500, "Unhandled error occurred");
});

app.listen(PORT, () => {
  console.log(`✅ Server started on http://localhost:${PORT}`);
  console.log(`📦 Using Fake Store API: ${FAKE_STORE_API}`);
  console.log(`💾 User data persistence enabled`);
});
