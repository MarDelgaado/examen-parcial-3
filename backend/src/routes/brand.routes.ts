import {Router} from "express";
import {createBrand, getBrands} from "../controllers/brand.controller.ts";
const router =Router();
router.post("/", createBrand);
router.get("/", getBrands);
export default router;
