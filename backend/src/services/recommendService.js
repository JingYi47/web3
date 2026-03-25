import Behavior from "../models/behaviorModel.js";

export const getSimilarProducts = async (productId) => {
  const product = await Product.findById(productId);

  if (!product) return [];

  const behaviorUsers = await Behavior.find({
    product: productId,
    action: "view",
  }).distinct("user");

  return await Product.find({
    _id: { $ne: productId },
    $or: [
      { brand: product.brand },
      { category: product.category },
      { createdBy: { $in: behaviorUsers } },
    ],
  }).limit(6);
};
