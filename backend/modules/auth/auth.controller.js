import * as authService from "./auth.service.js";
import generateToken from "../../utils/generateToken.js";

export const registerUser = async (req, res) => {
  try {
    const user = await authService.register(req.body);

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
      message: "Account created successfully. Welcome aboard!",
    });
  } catch (error) {
    console.error("[registerUser] error:", error);
    switch (error.code) {
      case "VALIDATION_ERROR":
      case "USER_EXISTS":
        return res.status(400).json({ message: error.message });

      default: {
        const message = error.message?.includes("JWT secret is missing")
          ? "Service configuration error. Please try again shortly."
          : "We're having trouble creating your account. Please try again later.";
        return res.status(500).json({ message });
      }
    }
  }
};

export const loginUser = async (req, res) => {
  try {
    const user = await authService.login(req.body.email, req.body.password);

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
      message: `Welcome back, ${user.name}!`,
    });
  } catch (error) {
    console.error("[loginUser] error:", error);
    switch (error.code) {
      case "VALIDATION_ERROR":
        return res.status(400).json({ message: error.message });

      case "USER_NOT_FOUND":
      case "INVALID_PASSWORD":
        return res.status(401).json({ message: error.message });

      default: {
        const message = error.message?.includes("JWT secret is missing")
          ? "Service configuration error. Please try again shortly."
          : "Login failed. Please try again later.";
        return res.status(500).json({ message });
      }
    }
  }
};

export const getUserProfile = async (req, res) => {
  if (!req.user) {
    return res
      .status(401)
      .json({ message: "Session expired. Please log in again." });
  }

  res.json({
    _id: req.user._id,
    name: req.user.name,
    email: req.user.email,
    role: req.user.role,
  });
};
