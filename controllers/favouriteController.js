
import {getFavouriteModel , addFavouriteModel , deleteFavouriteModel} from '../service/favouriteModels.js'


export const getFavourite = async (req,res) => {
  const user_id = req.user.id
  const result = await getFavouriteModel(user_id)
  res.status(200).json(result)
}

export const addFavourite = async (req,res) => {
  const { product_id } = req.body
  const user_id = req.user.id
  const result = await addFavouriteModel(product_id,user_id)
  res.status(200).json(result)
}

export const deleteFavourite = async (req,res) => {
  const id = req.params.id
  const user_id = req.user.id
  const result = await deleteFavouriteModel(user_id,id)
  res.status(200).json(result)
}