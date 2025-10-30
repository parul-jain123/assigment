import Product from "../Models/productModel.js";

export const getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    if (products.length === 0) {
      // Create mock products only if DB is empty
      const mockProducts = [
        { name: "Phone", price: 12000, image: "📱" },
        { name: "Laptop", price: 55000, image: "💻" },
        { name: "Headphones", price: 2500, image: "🎧" },
        { name: "Watch", price: 4500, image: "⌚" },
      ];
      const created = await Product.insertMany(mockProducts);
      return res.json(created);
    }
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Error fetching products" });
  }
};
