import { Types } from "mongoose";
import * as productService from "./product.service.js";

const validationError = (message) => {
  const error = new Error(message);
  error.isValidation = true;
  return error;
};

const parseNumber = (value, name, { min, integer } = {}) => {
  if (value === undefined) return undefined;

  const num = Number(value);
  if (Number.isNaN(num))
    throw validationError(`Please enter a valid ${name.toLowerCase()}`);
  if (min !== undefined && num < min)
    throw validationError(`${name} must be at least ${min}`);
  if (integer && !Number.isInteger(num))
    throw validationError(`${name} must be a whole number`);

  return num;
};

export const getProducts = async (req, res) => {
  try {
    const { keyword, category, sort } = req.query;

    const page = parseNumber(req.query.page ?? 1, "page", {
      min: 1,
      integer: true,
    });
    const limit = parseNumber(req.query.limit ?? 20, "limit", {
      min: 1,
      integer: true,
    });
    const minPrice = parseNumber(req.query.minPrice, "minPrice", { min: 0 });
    const maxPrice = parseNumber(req.query.maxPrice, "maxPrice", { min: 0 });

    if (
      minPrice !== undefined &&
      maxPrice !== undefined &&
      minPrice > maxPrice
    ) {
      throw validationError(
        "The minimum price cannot be higher than the maximum price"
      );
    }

    const products = await productService.getAllProducts({
      keyword,
      category,
      sort,
      page,
      limit,
      minPrice,
      maxPrice,
    });
    return res.status(200).json(products);
  } catch (error) {
    if (error.isValidation)
      return res.status(400).json({ message: error.message });
    return res
      .status(500)
      .json({
        message:
          "We're having trouble loading products right now. Please try again in a moment.",
      });
  }
};

export const getSingleProduct = async (req, res) => {
  try {
    if (!Types.ObjectId.isValid(req.params.id)) {
      return res
        .status(400)
        .json({
          message:
            "This product link appears to be invalid. Please check and try again.",
        });
    }

    const product = await productService.getProductById(req.params.id);
    if (!product)
      return res
        .status(404)
        .json({
          message:
            "We couldn't find this product. It may have been removed or is no longer available.",
        });
    return res.status(200).json(product);
  } catch (error) {
    return res
      .status(500)
      .json({
        message:
          "We're having trouble loading this product right now. Please try again in a moment.",
      });
  }
};
