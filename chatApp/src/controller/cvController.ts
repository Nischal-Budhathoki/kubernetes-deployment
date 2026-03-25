import { Request, Response } from "express";
import { prisma } from "../config/prisma.js";
import { cvData, updateCVRecordSchema } from "../validations/cvExtract.js";
import { file, success } from "zod";



export const clientCvData = async (req:Request, res:Response) =>{
    try {
        //parsing the data from the cv
        const data =  cvData.parse(req.body);

        //checking the duplicay of the data
       const existingClient = await prisma.candidate.findFirst({
      where: {
        OR: [
          { clientEmail: data.clientEmail },
          { contact: data.contact },
        ],
      },
    }); 

    //if exisiting client
    if(existingClient){
        return res.status(400).json({
        success: false,
        message: "Candidate already exists",
      });

      //create candidate
      const candidate = await prisma.candidate.create({
        data:{
            fullName:data.fullName,
            contact:data.contact,
            experienceYears:data.experienceYears,
            clientEmail:data.clientEmail,
            expectedSalaryMin:data.expectedSalaryMin,
            expectedSalaryMax:data.expectedSalaryMax,
            currentSalary:data.currentSalary,
            currency:data.currency,
            jobCategory:data.jobCategory,
            salaryBand:data.salaryBand,
            salaryType:data.salaryType,
            visaStatus:data.visaStatus
        }
      });

      //if duplicate
      if(!candidate){
        return res.status(409).json({
            success:false,
            message:"Candidate Record already present, Check the DB"
        })
      }

      //return success, if everything is fine
      return res.status(201).json({
      success: true,
      message: "Candidate created successfully",
      data: candidate,
    }); 
    }
    } catch (error:any) {
         return res.status(500).json({
      success: false,
      message: "Server error",
    });
        
    }
}

export const createdCvRecord = async (req: Request, res: Response) => {
  try {
    // ✅ Validate input (NO await)
    const record = updateCVRecordSchema.parse(req.body);

    // ❗ Ensure required fields exist
    if (!record.fileUrl || !record.candidateId) {
      return res.status(400).json({
        success: false,
        message: "fileUrl and candidateId are required"
      });
    }

    // ✅ Check duplicate
    const existingRecord = await prisma.cVRecord.findFirst({
      where: {
        OR: [
          { fileUrl: record.fileUrl },
          { candidateId: record.candidateId }
        ]
      }
    });

    if (existingRecord) {
      return res.status(400).json({
        success: false,
        message: "CV Record already exists"
      });
    }

    // ✅ Create CV record
    const cvParsed = await prisma.cVRecord.create({
      data: {
        fileUrl: record.fileUrl,
        rawText: record.rawText,
        parsedJson: record.parsedJson,
        candidateId: record.candidateId
      }
    });

    return res.status(201).json({
      success: true,
      message: "CV Record created successfully",
      data: cvParsed
    });

  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message || "Server error"
    });
  }
};