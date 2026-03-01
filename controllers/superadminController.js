import { generateAdminToken } from "../middleware/jwt.js"

export const login = (req,res) => {
  const password = req.body.password
  console.log(password)
  try{
    if(password == process.env.SUPERADMIN_PASSWORD){
      const token = generateAdminToken(password,'superadmin')
      res.status(200).json({valid:true , message : token})
    }
    else{
      res.status(401).json({ valid:false , message:'yalnys parol'})
    }
  }catch(error){
    console.log(error)
  }
}