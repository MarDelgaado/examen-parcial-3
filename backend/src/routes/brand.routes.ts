import { Router } from "express";
import { createBrand, getBrands } from "../controllers/brand.controller";

export class BrandRoutes {
  static get router(): Router {
    const router = Router();
    router.post("/", createBrand);
    router.get("/", getBrands);
    return router;
  }
}
