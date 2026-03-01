import {Router} from 'express'
import { verifyToken } from '../middleware/jwt.js'
import { roleMiddleware } from '../middleware/roleMiddleware.js'
import { getFavourite , addFavourite , deleteFavourite } from '../controllers/favouriteController.js'

const router = Router()

router.get('/',verifyToken,roleMiddleware('user'),getFavourite)
router.post('/',verifyToken,roleMiddleware('user'),addFavourite)
router.delete('/:id',verifyToken,roleMiddleware('user'),deleteFavourite)


export default router