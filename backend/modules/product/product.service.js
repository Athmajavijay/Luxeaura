import mongoose from "mongoose";
import Product from "../../models/Product.js";

export const getAllProducts = async ({
  keyword,
  category,
  minPrice,
  maxPrice,
  sort = "-createdAt",
  page = 1,
  limit = 20,
}) => {
  const query = {};

  if (keyword) {
    query.name = { $regex: keyword, $options: "i" };
  }

  if (category) {
    query.category = category;
  }

  if (minPrice !== undefined || maxPrice !== undefined) {
    query.price = {
      ...(minPrice !== undefined && { $gte: minPrice }),
      ...(maxPrice !== undefined && { $lte: maxPrice }),
    };
  }
  const allowedSorts = ['price', '-price', 'createdAt', '-createdAt'];
  const safeSort = allowedSorts.includes(sort) ? sort : '-createdAt';

  const skip = (page - 1) * limit;

  return Product.find(query).sort(safeSort).skip(skip).limit(limit).lean();
};

export const getProductById = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }
  return Product.findById(id).lean();
};
