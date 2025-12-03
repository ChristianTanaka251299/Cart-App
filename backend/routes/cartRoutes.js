import express from "express";
import {
  getCart,
  createCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
} from "../controllers/cartController.js";

const router = express.Router();

router.post("/", createCart);
router.get("/:cartId", getCart);
router.post("/:cartId/items", addToCart);
router.put("/:cartId/items/:itemId", updateCartItem);
router.delete("/:cartId/items/:itemId", removeFromCart);
router.delete("/:cartId", clearCart);

export default router;
