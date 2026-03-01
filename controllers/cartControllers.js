import { addCartModel, deleteCartModel, getCartModel , updateCartModel , clearCartModel } from "../service/cartModels.js"



export const getCart = async (req,res) => {
  try{
    const user_id = req.user.id
    const result = await getCartModel(user_id)
    res.status(200).json(result)
  }catch(error){
    console.error(error)
  }
}

export const addCart = async (req,res) => {
  try{
    const { product_id } = req.body
    const user_id = req.user.id
    const result = await addCartModel(product_id,user_id)
    res.status(200).json(result)
  }
  catch(error){
    console.error(error)
  }
}

export const deleteCart = async (req,res) => {
  try{
    const id = req.params.id
    const user_id = req.user.id
    const result = await deleteCartModel(user_id,id)
    res.status(200).json(result)

  }
  catch(error){
    console.error(error)
  }
}

export const clearCart = async (req,res) => {
  try{
    const user_id = req.user.id
    const result = await clearCartModel(user_id)
    res.status(200).json(result)

  }
  catch(error){
    console.error(error)
  }
}

export const updateCart = async (req,res) => {
  try{
    const id = req.params.id
    const user_id = req.user.id
    const {stock} = req.body
    const result = await updateCartModel(id,user_id,stock)
    res.status(200).json(result)
  }
  catch(error){
    console.error(error)
  }
}