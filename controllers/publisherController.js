import {  getPublishersModel } from "../service/publisherModels.js"


export const getPublishers = async (req,res) => {
  const allPublisher = await getPublishersModel()
  res.status(200).json(allPublisher)
}

// export const newCategory = async (req,res) => {
//   const {category} = req.body
//   try{
//     const addCategory = await newCategoryModel(category)
//     res.status(200).json(addCategory)
//   }catch(error){
//     console.log(error)
//   }
// }

// export const updateCategory = async (req,res) => {
//   const {category} = req.body
//   try{
//     const id = req.params.id
//     const update = await updateModel(id,category)
//     res.status(200).json(update)
//   }catch(error){
//     console.log(error)
//   }
// }

// export const deleteCategory = async (req,res) => {
//   const id = req.params.id
//   try{
//     const deleteItem = await deleteCategoryModel(id)
//     res.status(200).json(deleteItem)
//   }catch(error){
//     console.log(error) 
//   }
// }