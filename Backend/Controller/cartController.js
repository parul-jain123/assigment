import Cart from "../Models/cartModel.js";
import Product from "../Models/productModel.js";
export const getCart = async (req, res) => {
  const cart = await Cart.find().populate("product");
  const total = cart.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  res.json({ cart, total });
};
// Controller/cartController.js
export const saveCart = async (req, res) => {
  try {
    const { items, total } = req.body;

    if (!items || !total) {
      return res.status(400).json({ message: "Items and total are required" });
    }

    console.log("🛒 Cart Data:", { items, total });

    res.status(201).json({ message: "Cart data saved successfully", data: { items, total } });
  } catch (error) {
    console.error("❌ Error saving cart:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

 // assuming you have a Product model

// Add to Cart
export const addToCart = async (req, res) => {
  try {
    const { productId, qty } = req.body;

    // Find product details
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const total = product.price * qty;

    // Save in Cart
    const newItem = new Cart({
      product: productId,
      name: product.name,
      price: product.price,
      qty,
      total,
    });

    await newItem.save();
    res.status(201).json({
      message: "Item added to cart",
      item: newItem,
    });
  } catch (error) {
    console.error("Error adding to cart:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const removeFromCart = async (req, res) => {
  const { id } = req.params;
  await Cart.findByIdAndDelete(id);
  res.json({ message: "Item removed from cart" });
};
// In cartController.js
export const updateCartQty = async (req, res) => {
  try {
    const { id } = req.params;
    const { qty } = req.body;

    const updatedItem = await Cart.findByIdAndUpdate(
      id,
      { qty },
      { new: true }
    );

    res.json(updatedItem);
  } catch (error) {
    console.error("Error updating cart quantity:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

