import express from "express";
import { getCart, addToCart, removeFromCart,updateCartQty } from "../Controller/cartController.js";

const router = express.Router();
router.get("/", getCart);
router.post("/add", addToCart);
router.delete("/:id", removeFromCart);
router.put("/cart/:id", updateCartQty);

export default router;
