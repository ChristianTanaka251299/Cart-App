const express = require("express");
const router = express.Router();
const {
  getCart,
  createCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
} = require("../controllers/cartController");

router.post("/", createCart);
router.get("/:cartId", getCart);
router.post("/:cartId/items", addToCart);
router.put("/:cartId/items/:itemId", updateCartItem);
router.delete("/:cartId/items/:itemId", removeFromCart);
router.delete("/:cartId", clearCart);

module.exports = router;
