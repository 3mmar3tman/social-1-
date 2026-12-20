import jwt, { SignOptions } from "jsonwebtoken";

interface TokenPayload {
  userId: string;
}

export const generateToken = (userId: string): string => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is not defined");
  }

  const expiresIn = (process.env.JWT_EXPIRES_IN ||
    "7d") as SignOptions["expiresIn"];

  return jwt.sign({ userId } satisfies TokenPayload, secret, {
    expiresIn,
  });
};