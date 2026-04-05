import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "../lib/prisma";
import { env } from "../config/env";
import { generateAccessToken, generateRefreshToken } from "../utils/jwt";

export const registerUser = async (name: string, email: string, password: string) => {
  const existingUser = await prisma.user.findUnique({
    where: { email }
  });

  if (existingUser) {
    throw { status: 400, message: "Email already registered" };
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword
    }
  });

  return user;
};

export const loginUser = async (email: string, password: string) => {
  const user = await prisma.user.findUnique({
    where: { email }
  });

  if (!user) {
    throw { status: 401, message: "Invalid email or password" };
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    throw { status: 401, message: "Invalid email or password" };
  }

  const accessToken = generateAccessToken(user.id);
  const refreshToken = generateRefreshToken(user.id);

  await prisma.user.update({
    where: { id: user.id },
    data: { refreshToken }
  });

  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email
    },
    accessToken,
    refreshToken
  };
};

export const refreshAccessToken = async (token: string) => {
  if (!token) {
    throw { status: 401, message: "Refresh token required" };
  }

  let decoded: { userId: number };

  try {
    decoded = jwt.verify(token, env.JWT_REFRESH_SECRET) as { userId: number };
  } catch {
    throw { status: 401, message: "Invalid refresh token" };
  }

  const user = await prisma.user.findUnique({
    where: { id: decoded.userId }
  });

  if (!user || user.refreshToken !== token) {
    throw { status: 401, message: "Invalid refresh token" };
  }

  const accessToken = generateAccessToken(user.id);

  return accessToken;
};

export const logoutUser = async (userId: number) => {
  await prisma.user.update({
    where: { id: userId },
    data: { refreshToken: null }
  });
};