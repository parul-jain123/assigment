import express from "express";
import { getProducts } from "../Controller/productController.js";

const router = express.Router();
router.get("/", getProducts);
export default router;
