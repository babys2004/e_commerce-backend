import { Router } from "express";
import { verifyToken } from "../middleware/jwt.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";
import {  getCategories } from "../controllers/categoryController.js";

const router = Router()


router.get('/',getCategories)
// router.post('/',verifyToken,roleMiddleware('superadmin'),newCategory)
// router.patch('/:id',verifyToken,roleMiddleware('superadmin'),updateCategory)
// router.delete('/:id',verifyToken,roleMiddleware('superadmin'),deleteCategory)

export default router