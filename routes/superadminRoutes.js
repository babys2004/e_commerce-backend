import {Router} from "express";
import { login } from "../controllers/superadminController.js";


const router = Router()

router.post('/login',login)

export default router