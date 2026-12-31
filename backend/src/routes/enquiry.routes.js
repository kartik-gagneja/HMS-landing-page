import { Router } from "express";
import {
  createEnquiry,
  verifyEnquiryEmail,
} from "../controllers/enquiry.controller.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();
router.post("/", asyncHandler(createEnquiry));
router.get("/verify-email", asyncHandler(verifyEnquiryEmail));
export default router;
