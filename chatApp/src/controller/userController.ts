import type { Request, Response } from "express";
import { loginSchema, registerSchema } from "../validations/userValidations.js";
import { prisma } from "../config/prisma.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import {  ZodError } from "zod";
import { ROLES } from "../../src/generated/prisma/client.js";

// ================= REGISTER =================
export const registerController = async (req: Request, res: Response) => {
  try {
    // ✅ Validate input
    const register = registerSchema.parse(req.body);

    // ✅ Check existing user
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [
          { email: register.email },
          { userName: register.userName },
          { phoneNumber: register.phoneNumber },
        ],
      },
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "User already exists",
      });
    }

    // ✅ Hash password
    const hashedPassword = await bcrypt.hash(register.password, 10);

    // ✅ Create user
    const newUser = await prisma.user.create({
      data: {
        email: register.email,
        userName: register.userName,
        firstName: register.firstName,
        lastName: register.lastName,
        phoneNumber: register.phoneNumber,
        password: hashedPassword,
        roles: register.roles as ROLES
      },
    });

    // ✅ Success response
    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: {
        id: newUser.id,
        email: newUser.email,
        userName: newUser.userName,
        firstName: newUser.firstName,
        lastName: newUser.lastName,
      },
    });

  } catch (error: any) {
    if (error instanceof ZodError) {
      return res.status(400).json({
        success: false,
        errors: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};

// ================= LOGIN =================
export const loginController = async (req: Request, res: Response) => {
  try {
    // ✅ Validate input
    const login = loginSchema.parse(req.body);

    // ✅ Find user (better to use findUnique if userName is unique)
    const existingUser = await prisma.user.findUnique({
      where: {
        userName: login.userName,
      },
    });

    // ❌ User not found
    if (!existingUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // ✅ Compare password
    const isPasswordMatched = await bcrypt.compare(
      login.password,
      existingUser.password
    );

    if (!isPasswordMatched) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    // ✅ Generate JWT
    const token = jwt.sign(
      {
        id: existingUser.id,
        roles: existingUser.roles,
      },
      process.env.JWT_SECRET as string,
      {
        expiresIn: "7d",
      }
    );

    // ✅ Success response
    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
    });

  } catch (error: any) {
    if (error instanceof ZodError) {
      return res.status(400).json({
        success: false,
        errors: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};

export const getUserRegisteredDetails = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = (req as any).user?.id;

    //safetyCheck
    if(!userId){
      return res.status(401).json({
        success:false,
        mesage:"Unauthorized User!!!"
      })
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        userName: true,
        firstName: true,
        lastName: true,
        roles: true,
      },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "User details retrieved successfully",
      user,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};