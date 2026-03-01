import { deleteProductModel, getAllProductsModel, getProductModel, newProductModel , getCustomPageProductsModel , getCustomPageProductsAdminModel , updateProductModel , getProductForUpdateModel , getNewProductsModel , getPublisherProductsModel , getRelatedProductsModel
   , getCardsModel , getProductsByCategoryModel , getProductsByPublisherModel , getPopularProductsModel } from "../service/productsModels.js"
import { getProductsCategoriesModel} from '../service/CategoryModels.js'

export const getCards = async (req,res) => {
  const { category_id } = req.query
  try{
    const product = await getCardsModel(category_id)
    res.status(200).json(product)
  } catch(error){
    console.log(error)
  }
}

export const getProduct = async (req,res) => {
  const { id } = req.params
  try{
    const product = await getProductModel(id)
    const product_category = await getProductsCategoriesModel(id)
    product[0]['categories'] = product_category
    res.status(200).json(product)
  } catch(error){
    console.log(error)
  }
}

export const getNewProducts = async (req,res) => {
  try{
    const product = await getNewProductsModel()
    res.status(200).json(product)
  } catch(error){
    console.log(error)
  }
}

export const getPopularProducts = async (req,res) => {
  try{
    const product = await getPopularProductsModel()
    res.status(200).json(product)
  } catch(error){
    console.log(error)
  }
}

export const getPublisherProducts = async (req,res) => {
  const { id , product_id} = req.query
  try{
    const products = await getPublisherProductsModel(id,product_id)
    res.status(200).json(products)
  } catch(error){
    console.log(error)
  }
}

export const getRelatedProducts = async (req,res) => {
  const {id , product_id} = req.query
  try{
    const products = await getRelatedProductsModel(id,product_id)
    res.status(200).json(products)
  } catch(error){
    console.log(error)
  }
}

export const getProductsByCategory = async (req,res) => {
  const id = req.params.id  
  try{
    const result = await getProductsByCategoryModel(id)
    res.status(200).json(result)
  }catch(error){
    console.log(error)
  }
}

export const getProductsByPublisher = async (req,res) => {
  const id = req.params.id
  try{
    const result = await getProductsByPublisherModel(id)
    res.status(200).json(result)
  }catch(error){
    console.log(error)
  }
}

export const getProductForUpdate = async (req,res) => {
  const { id } = req.params
  try{
    const product = await getProductForUpdateModel(id)
    const product_category = await getProductsCategoriesModel(id)
    product[0]['categories'] = product_category
    res.status(200).json(product)
  } catch(error){
    console.log(error)
  }
}


export const newProduct = async (req,res) => {
  try{
    const { name , category , price , stock , poster , second_poster , about , image_url,release_date , youtube_video , publisher} = req.body
    if(!name || !category || !price || !stock || !image_url || !poster || !second_poster || !about || !release_date || !youtube_video || !publisher){
      return res.status(400).json('Maglumatlar doly dal!')
    }
    const addProduct = await newProductModel(name,category,price,stock,poster, second_poster,about,release_date,youtube_video,publisher,image_url)
    res.status(200).json(addProduct)
  }catch(error){
    console.log(error)
  }
    
}

export const updateProduct = async (req,res) => {
  const id = req.params.id
  const {name , category , price , poster , second_poster , image_url , release_date , about , youtube_video , publisher} = req.body
  try{
    const updateItem = await updateProductModel(name,price,poster ,second_poster,release_date,about,youtube_video ,publisher,category,image_url,id)
    res.status(200).json(updateItem)
  }catch(error){
    console.log(error)
  }
}

export const deleteProduct = async (req,res) => {
  const id = req.params.id
  try{
    const deleteItem = await deleteProductModel(id)
    res.status(200).json(deleteItem)
  }catch(error){
    console.log(error)
  }
}

export const getAllProducts = async (req,res) => {
  const { page , search } = req.query
  try{
    const products = await getAllProductsModel(search)
    const customProducts = await getCustomPageProductsModel(page , search)
    const totalPage = Math.ceil(products / 10)
    res.status(200).json({ result : customProducts , total : totalPage})
  } catch(error){
    console.log(error)
    res.status(505).json('yalnyslyk yuza cykdy')
  }
}

export const getAllAdminProducts = async (req,res) => {
  const { page , sortType , order , search } = req.query
  try{
    const allProducts = await getAllProductsModel(search)
    const customProducts = await getCustomPageProductsAdminModel(page , sortType , order , search)
    const totalPage = Math.ceil(allProducts / 10)
    res.status(200).json({products:customProducts , total:totalPage})
  } catch(error){
    console.log(error)
    res.status(505).json('yalnyslyk yuza cykdy')
  }
}