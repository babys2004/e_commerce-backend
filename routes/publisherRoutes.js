import { Router } from "express";
import { verifyToken } from "../middleware/jwt.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";
import {  getPublishers } from "../controllers/publisherController.js";

const router = Router()


router.get('/',getPublishers)
// router.post('/',verifyToken,roleMiddleware('superadmin'),newCategory)
// router.patch('/:id',verifyToken,roleMiddleware('superadmin'),updateCategory)
// router.delete('/:id',verifyToken,roleMiddleware('superadmin'),deleteCategory)

export default router