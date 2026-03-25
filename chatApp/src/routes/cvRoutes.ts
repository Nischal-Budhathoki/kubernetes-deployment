import express from "express";
import {
  clientPreValidations,
  getAllClientInfo,
  getSingleClient,
  categoryClient,
  genderData
} from "../controller/clientData.js";

const router = express.Router();

// ✅ Create
router.post("/", clientPreValidations);

// ✅ Get all
router.get("/", getAllClientInfo);

// ✅ Filters (VERY IMPORTANT: put BEFORE :id)
router.get("/category/:category", categoryClient);
router.get("/gender/:gender", genderData);

// ✅ Get single
router.get("/:id", getSingleClient);

export default router;