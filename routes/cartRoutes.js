import {Router} from 'express'
import { verifyToken } from '../middleware/jwt.js'
import { roleMiddleware } from '../middleware/roleMiddleware.js'
import { addCart, deleteCart, getCart , updateCart , clearCart } from '../controllers/cartControllers.js'

const router = Router()

router.get('/',verifyToken,roleMiddleware('user'),getCart)
router.post('/',verifyToken,roleMiddleware('user'),addCart)
router.delete('/all',verifyToken,roleMiddleware('user'),clearCart)
router.delete('/:id',verifyToken,roleMiddleware('user'),deleteCart)
router.patch('/:id',verifyToken,roleMiddleware('user'),updateCart)


export default router