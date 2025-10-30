// Controller/checkoutController.js
 // Import model (see below)
import Order from "../Models/orderModel.js";
export const checkout = async (req, res) => {
  try {
    const { name, email } = req.body;

    // Validate fields
    if (!name || !email) {
      return res.status(400).json({ message: "Name and Email are required" });
    }

    // Save only name and email in MongoDB
    const newCheckout = await Order.create({ name, email });

    res.status(201).json({
      message: "Checkout details saved successfully",
      data: newCheckout,
    });
  } catch (error) {
    console.error("Checkout Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
