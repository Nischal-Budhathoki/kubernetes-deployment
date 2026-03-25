import type { Request, Response } from "express";
import { prisma } from "../config/prisma.js";
import { preCvInfoClient } from "../validations/cvUploadValidation.js";
import { GENDER } from "../generated/prisma/enums.js";


export const clientPreValidations = async (req: Request, res: Response) => {
  try {
    const result = preCvInfoClient.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        success: false,
        errors: result.error.format(),
      });
    }

    const clientInfo = result.data;

    // ✅ Check if client already exists
    const existingClient = await prisma.client.findFirst({
      where: {
        OR: [
          { email: clientInfo.email },
          { phoneNumber: clientInfo.phoneNumber },
        ],
      },
    });

    if (existingClient) {
      return res.status(409).json({
        success: false,
        message: "Client already exists",
      });
    }

    // ✅ Create new client
    const client = await prisma.client.create({
      data: clientInfo,
    });

    return res.status(200).json({
      success: true,
      message: "Client info saved successfully",
      data: client,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};

//get all of client records
export const getAllClientInfo = async (req: Request, res: Response) => {
  try {
    const client = await prisma.client.findMany({
      orderBy: { createdAt: "desc" },
    });

    return res.status(200).json({
      success: true,
      count: client.length,
      data: client,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//get single Id wise records
export const getSingleClient = async (req: Request, res: Response) => {
  try {
    const clientId = await prisma.client.findUnique({
      where: { id: Number(req.params.id) },
    });

    if (!clientId) {
      return res.status(404).json({
        success: false,
        message: "Client not Found",
      });
    }

    //for success
    return res.status(200).json({
      success: true,
      message: "Client record found",
      data: clientId,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//get category wise records
export const categoryClient = async (req: Request, res: Response) => {
  try {
      const category = req.params;

    const client = await prisma.client.findMany({
      where: category ,
    });

    return res.status(200).json({
      success: true,
      count: client.length,
      data: client,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//get gender wise records

export const genderData = async(req:Request, res:Response)=>{
  try {
      const { gender } = req.params;

const normalizedGender = gender.toString();

if (!["MALE", "FEMALE"].includes(normalizedGender)) {
  return res.status(400).json({
    success: false,
    message: "Invalid gender value",
  });
}

    const client = await prisma.client.findMany({
      where: {gender: normalizedGender as GENDER}
    });

    //fi success
    return res.status(200).json({
      success: true,
      count: gender.length,
      data: gender,
    });
  } catch (error:any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
    
  }
}
