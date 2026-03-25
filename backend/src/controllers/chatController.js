import axios from "axios";
import { Product } from "../models/productModel.js";

export const chat = async (req, res) => {
  try {
    const { message } = req.body;

    // 🔥 gọi AI Flask
    const ai = await axios.post("http://localhost:5000/chat", {
      message,
    });

    let products = [];

    // nếu AI trả category → lọc sản phẩm
    if (ai.data.category) {
      products = await Product.find({
        category: ai.data.category,
      }).limit(5);
    }

    res.json({
      reply: ai.data.reply,
      products,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
