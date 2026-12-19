import User from "../models/User.js";
import { AppError } from "../utils/appError.js";
import { createToken } from "../utils/token.js";

const publicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  createdAt: user.createdAt,
});

export const register = async (request, response, next) => {
  try {
    const { name, email, password } = request.body;

    if (!name || !email || !password) {
      throw new AppError("Name, email, and password are required", 400);
    }

    const existingUser = await User.findOne({ email: email.trim().toLowerCase() });
    if (existingUser) {
      throw new AppError("An account with this email already exists", 409);
    }

    const user = await User.create({ name, email, password });
    const token = createToken(user._id);

    response.status(201).json({
      success: true,
      message: "Registration successful",
      data: {
        token,
        user: publicUser(user),
      },
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (request, response, next) => {
  try {
    const { email, password } = request.body;

    if (!email || !password) {
      throw new AppError("Email and password are required", 400);
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase(),
    }).select("+password");

    if (!user || !(await user.comparePassword(password))) {
      throw new AppError("Incorrect email or password", 401);
    }

    const token = createToken(user._id);

    response.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        token,
        user: publicUser(user),
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getMe = async (request, response) => {
  response.status(200).json({
    success: true,
    data: {
      user: publicUser(request.user),
    },
  });
};
