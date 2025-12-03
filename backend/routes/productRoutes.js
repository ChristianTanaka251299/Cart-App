import express from "express";
import upload, { handleMulterError } from "../middleware/upload.js";
import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";

const router = express.Router();

router.get("/", getAllProducts);
router.get("/:id", getProductById);

router.post("/", upload.single("image"), handleMulterError, createProduct);

router.put("/:id", upload.single("image"), handleMulterError, updateProduct);

router.delete("/:id", deleteProduct);

export default router;
