
import db from "../db.js";



export const registerModel = async (name,phone,password) => {
  const result = await db.query('insert into users (name , tel_phone , password) values ($1,$2,$3) returning id,name',[name,phone,password])
  return result.rows
}

export const findUserByPhone = async (number) => {
  const result = await db.query('select id , tel_phone , password from users where tel_phone = $1', [number])
  return result.rows
}

export const findUserByIdModel = async (id) => {
  const result = await db.query(' select name , password , tel_phone from users where id = $1', [id])
  return result.rows
}

export const updateModel = async (id,name,phone,password) => {
  const result = await db.query("update users set name = $1 , tel_phone = $2 where id = $3 returning *",[name,phone,id])
  return result.rows
}

export const updatePasswordModel = async (id,password) => {
  const result = await db.query("update users set password = $1 where id = $2 returning *",[password,id])
  return result.rows
}


export const getAllUsersModel = async () => {
  const result = await db.query('select name , tel_phone from users')
  return result.rows
}

export const  checkNumberModel = async (phone) => {
  const result = await db.query('select tel_phone , id from users where tel_phone = $1',[phone])
  return result.rows
}