
import { createOrderModel, getAllOrderModel, postOrderItemsModel , getOrderModel , updateStatusModel , getCustomOrderModel } from '../service/orderModels.js'

export const createOrder = async (req,res) => {
  const {address , payment , totalPrice} = req.body
  console.log(req.body)
  if(!address,!payment) return res.status(400).json('maglumatlar doly da!')
  try{
    const user_id = req.user.id
    const result = await createOrderModel(user_id , address , payment , totalPrice)
    res.status(200).json(result[0])
  }catch(error){
    console.error(error)
  }
}

export const postOrderItems = async (req,res) => {
  try{
    const user_id = req.user.id;
    const {stock , product_id , order_id} = req.body
    const order_items = await postOrderItemsModel(order_id,product_id,stock,user_id)
    res.status(200).json(order_items)
  }catch(error){
    console.error(error)
  }
}

export const getAllOrder = async (req,res) => {
  try{
    const result = await getAllOrderModel()
    res.status(200).json(result)
  }catch(error){
    console.log(error)
  }
}

export const getCustomOrder = async (req,res) => {
  const user_id = req.user.id
  try{
    const result = await getCustomOrderModel(user_id)
    res.status(200).json(result)
  }catch(error){
    console.log(error)
  }
}

export const getOrder = async (req,res) => {
  try{
    const id = req.params.id
    const result = await getOrderModel(id)
    res.status(200).json(result)
  }catch(error){
    console.log(error)
  }
}

export const updateStatus = async (req,res) => {
  try{
    const id = req.params.id
    const {status} = req.body
    const result = await updateStatusModel(id,status)
    res.status(200).json(result)
  }catch(error){
    console.log(error)
  }
}