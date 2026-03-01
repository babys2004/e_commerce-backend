import {Router} from 'express'
import { verifyToken } from '../middleware/jwt.js'
import { roleMiddleware } from '../middleware/roleMiddleware.js'
import {createOrder , getAllOrder , getCustomOrder , postOrderItems , getOrder , updateStatus} from '../controllers/orderControllers.js'

const router = Router()

router.get('/all',verifyToken,roleMiddleware('admin'),getAllOrder)
router.get('/myorder',verifyToken,roleMiddleware('user'),getCustomOrder)
router.get('/:id',verifyToken,getOrder)
router.patch('/:id',verifyToken,roleMiddleware('admin'),updateStatus)
router.post('/',verifyToken,roleMiddleware('user'),postOrderItems)
router.post('/order',verifyToken,roleMiddleware('user'),createOrder)


export default router