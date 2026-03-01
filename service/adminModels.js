import db from "../db.js"

export const getAdminsModel = async () => {
  const result = await db.query('select name from admins')
  return result.rows
}

export const newAdminModel = async (name,password) => {
  const result = await db.query('insert into admins (name , password) values ($1,$2) returning name',[name,password])
  return result.rows
}

export const updateAdminModel = async (id,name) => {
  const result = await db.query('update admins set name = $1 where id = $2 returning name',[name , id])
  return result.rows
}

export const deleteAdminModel = async (id) => {
  const result = await db.query('delete from admins where id = $1 returning name',[id])
  return result.rows
}

export const findAdminByNameModel = async (name) => {
  const result = await db.query('select id,name,password from admins where name = $1',[name])
  return result.rows
}

export const getAdminModel = async (id) => {
  const result = await db.query('select id , name from admins where id = $1',[id])
  return result.rows
}