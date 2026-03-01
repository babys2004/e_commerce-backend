import bcrypt from 'bcrypt'
import { deleteAdminModel, newAdminModel, updateAdminModel , findAdminByNameModel , getAdminModel , getAdminsModel } from '../service/adminModels.js'
import { generateAdminToken } from '../middleware/jwt.js'

export const getAdmin = async (req,res) => {
  const id = req.user.id
  try{
    const admin = await getAdminModel(id)
    if(admin.length < 1){
      return res.status(401).json('user tapylmady')
    }
    return res.status(201).json(admin[0])
  }catch(error){
    console.log(error)
  }
}

export const getAdmins = async (req,res) => {
  try{
    const allAdmins = await getAdminsModel()
    res.status(200).json(allAdmins)
  }catch(error){
    console.log(error)
  }
}

export const newAdmin = async (req,res) => {
  const {name , password} = req.body
  try{
    const hashPassword = bcrypt.hash(password , process.env.SALT_ROUNDS)
    const addAdmin = await newAdminModel(name , hashPassword)
    res.status(200).json(addAdmin)
  }catch(error){
    console.log(error)
  }
}

export const updateAdmin = async (req,res) => {
  const id = req.params.id
  const {name} = req.body
  try{
    const update = await updateAdminModel(name , id)
    res.status(200).json(update)
  }catch(error){
    console.log(error)
  }
}

export const deleteAdmin = async (req,res) => {
  const id = req.params.id
  try{
    const deleteItem = await deleteAdminModel(id)
    res.status(200).json(deleteItem)
  }catch(error){
    console.log(error)
  }
}

export const login = async (req,res) => {
  const {name , password} = req.body
  try{
    const findAdminByName = await findAdminByNameModel(name)
    if(findAdminByName.length < 1){
      return res.status(200).json({valid:false , message : 'Admin tapylmady'})
    }
    // const checkPassword = await bcrypt.compare(password , findAdminByName[0].password)
    if(password != findAdminByName[0].password){
      return res.status(200).json({valid:false , message :'Parol nadogry'})
    }
    const token = generateAdminToken(findAdminByName[0].id,'admin')
    res.status(200).json({valid:true , message : token})
  }catch(error){
    console.log(error)
  }
}