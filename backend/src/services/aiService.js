import axios from "axios";
import { Product } from "../models/productModel.js";
import Behavior from "../models/behaviorModel.js";

export const getAIRecommend = async (userId) => {
  const products = await Product.find().lean();
  const behaviors = await Behavior.find().lean();

  const res = await axios.post("http://localhost:5000/recommend-user", {
    products,
    behaviors,
    userId,
  });

  return res.data;
};
