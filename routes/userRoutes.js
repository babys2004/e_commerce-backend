import { Router } from "express";
import { verifyToken } from "../middleware/jwt.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";
import { getUsers, login, register, update, updatePassword , user } from "../controllers/userController.js";

const router = Router()
router.get('/',verifyToken,roleMiddleware('admin'),getUsers)
router.get('/user',verifyToken,roleMiddleware('user'),user)
router.post('/register',register)
router.post('/login',login)
router.patch('/user',verifyToken,roleMiddleware('user'),update)
router.patch('/user/password',verifyToken,roleMiddleware('user'),updatePassword)

export default router