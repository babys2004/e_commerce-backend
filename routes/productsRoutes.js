
import { Router } from "express";
import { verifyToken } from "../middleware/jwt.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";
import { deleteProduct, getAllProducts, getAllAdminProducts, getProduct, newProduct ,updateProduct , getProductForUpdate , getCards , getNewProducts , getPublisherProducts , getRelatedProducts , getProductsByCategory , getProductsByPublisher , getPopularProducts } from "../controllers/productsController.js";

const router = Router()
router.get('/search',getAllProducts)
router.get('/admin',getAllAdminProducts)
router.get('/cards',getCards)
router.get('/new',getNewProducts)
router.get('/popular',getPopularProducts)
router.get('/publisher',getPublisherProducts)
router.get('/related',getRelatedProducts)
router.get('/category/:id',getProductsByCategory)
router.get('/publisher/:id',getProductsByPublisher)
router.get('/:id',getProduct)
router.get('/edit/:id',getProductForUpdate)
router.post('/',verifyToken,roleMiddleware('admin'),newProduct)
router.patch('/:id',verifyToken,roleMiddleware('admin'),updateProduct)
router.delete('/:id',verifyToken,roleMiddleware('admin'),deleteProduct)


export default router