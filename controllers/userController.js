import { generateToken } from "../middleware/jwt.js"
import { checkNumberModel, findUserByIdModel, findUserByPhone, getAllUsersModel, registerModel, updateModel , updatePasswordModel } from "../service/userModels.js"
import { phoneValidation } from "../validation/phoneNumberValidation.js"
import bcrypt from 'bcrypt'

export const register = async (req,res) => {
  const {name , phone , password} = req.body
  if(!name || !phone || !password){
    return res.status(200).json({valid:false , message :'maglumatlar doly dal'})
  }
  const salt_rounds = 10
  try{
    const validNumber = phoneValidation(phone)
    if(!validNumber.valid){
      return res.status(200).json({valid:false , message :validNumber.message})
    }
    const checkNumber = await checkNumberModel(phone)
    
    if(checkNumber.length > 0){
      return res.status(200).json({valid:false , message :'nomer on hem bar'})
    }
    const hashPassword = await bcrypt.hash(password,salt_rounds)
    const newUser = await registerModel(name , phone , hashPassword)
    
    const token = generateToken(newUser[0].id , 'user')
    return res.status(200).json({valid:true, message:token})    

  }catch(error){
    console.log(error)
  }
  
}

export const login = async (req,res) => {
  try{
    const { phone , password} = req.body
    if( !phone || !password){
      return res.status(200).json({valid:false , message :'maglumatlar doly dal'})
    }
    const findUser = await findUserByPhone(phone)
    if(findUser.length < 1){
      return res.status(200).json({ valid:false , message:'user tapylmady'})
    }
     const checkPassword = await bcrypt.compare(password,findUser[0].password)
    if(!checkPassword){
      return res.status(200).json({ valid:false , message:'parol yalnys'})
    }
    const token = generateToken(findUser[0].id , 'user')
    return res.status(200).json({ valid:true , message:token})
  }catch(error){
    console.log(error)
  }
}

export const update = async (req,res) => {
  try{
    const userId = req.user.id
    const {name , phone} = req.body
    if(!name || !phone) return res.status(400).json('Maglumatlar doly dal!')
    const updateUser = await updateModel(userId , name , phone)
    res.status(200).json(updateUser)
  }catch(error){
    console.log(error)
  }
}

export const updatePassword = async (req,res) => {
  try{
    const userId = req.user.id
    const {password,oldPassword} = req.body
    if(!oldPassword || !password) return res.status(400).json('Maglumatlar doly dal!')
      const findUser = await findUserByIdModel(userId)
    const checkPassword = await bcrypt.compare(oldPassword,findUser[0].password)
    if(!checkPassword){
      return res.status(200).json({ valid:false , message:' Onki parol yalnys!'})
    }

    const hashPassword = await bcrypt.hash(password,10)
    const updateUser = await updatePasswordModel(userId , hashPassword)

    res.status(200).json({ valid:true , message:' parol uytgedildi!'})
  }catch(error){
    console.log(error)
  }
}

export const getUsers = async (req,res) => {
  try{
    const result = await getAllUsersModel()
    res.status(200).json(result)
  }catch(error){
    console.log(error)
  }
}

export const user = async (req,res) => {
  const id = req.user.id
  try{
    const result = await findUserByIdModel(id)
    res.status(200).json({name:result[0].name,tel_phone:result[0].tel_phone})
  }catch(error){
    console.log(error)
  }
}