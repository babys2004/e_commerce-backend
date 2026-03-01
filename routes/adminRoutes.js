import {Router} from 'express'
import { verifyToken } from '../middleware/jwt.js'
import { roleMiddleware } from '../middleware/roleMiddleware.js'
import { deleteAdmin, getAdmins, newAdmin, updateAdmin , login , getAdmin} from '../controllers/adminControllers.js'
const router = Router()



router.get('/',verifyToken,roleMiddleware('superadmin'),getAdmins)
router.get('/admin',verifyToken,roleMiddleware('admin'),getAdmin)
router.post('/',verifyToken,roleMiddleware('superadmin'),newAdmin)
router.patch('/:id',verifyToken,roleMiddleware('superadmin'),updateAdmin)
router.delete('/:id',verifyToken,roleMiddleware('superadmin'),deleteAdmin)


router.post('/login',login)


export default router