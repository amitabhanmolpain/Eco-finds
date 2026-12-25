import User from "../models/User.js";
import bcrypt from "bcryptjs";
import { generateToken } from "../lib/utils.js";

const sanitizeUser = (userDoc) => {
  const userObj = userDoc.toObject ? userDoc.toObject() : { ...userDoc };
  delete userObj.password;
  return userObj;
};

export const signup = async (req, res) => {
  const { email, display_name, password } = req.body || {};
  try {
    if (!email || !display_name || !password) {
      return res.status(400).json({
        success: false,
        error: "Missing required details",
        message: "Missing required details",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const trimmedName = display_name.trim();

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        error: "Password must be at least 6 characters",
        message: "Password must be at least 6 characters",
      });
    }

    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        error: "Account already exists",
        message: "Account already exists",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await User.create({
      display_name: trimmedName,
      email: normalizedEmail,
      password: hashedPassword,
    });

    const token = generateToken(newUser._id);
    const safeUser = sanitizeUser(newUser);

    return res.status(201).json({
      success: true,
      user: safeUser,
      userData: safeUser,
      token,
      message: "Account created successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
      message: error.message,
    });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body || {};
  try {
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: "Email and password are required",
        message: "Email and password are required",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      return res.status(404).json({
        success: false,
        error: "User not found",
        message: "User not found",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        error: "Invalid credentials",
        message: "Invalid credentials",
      });
    }

    const token = generateToken(user._id);
    const safeUser = sanitizeUser(user);

    return res.status(200).json({
      success: true,
      user: safeUser,
      userData: safeUser,
      token,
      message: "Login successful",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
      message: error.message,
    });
  }
};

export const checkAuth = async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      user: req.user,
      userData: req.user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
      message: error.message,
    });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const { display_name, profilePic } = req.body || {};
    const userId = req.user._id;

    const updates = {};
    if (typeof display_name === "string") {
      const trimmedName = display_name.trim();
      if (!trimmedName) {
        return res.status(400).json({
          success: false,
          error: "Display name cannot be empty",
          message: "Display name cannot be empty",
        });
      }
      updates.display_name = trimmedName;
    }
    if (typeof profilePic !== "undefined") {
      updates.profilePic = profilePic;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        error: "No profile changes provided",
        message: "No profile changes provided",
      });
    }

    const updatedUser = await User.findByIdAndUpdate(userId, updates, {
      new: true,
    }).select("-password");

    return res.status(200).json({
      success: true,
      user: updatedUser,
      userData: updatedUser,
      message: "Profile updated successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
      message: error.message,
    });
  }
};
