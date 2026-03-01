import db from '../db.js'

export const getCartModel = async (user_id) => {
  const result = await db.query('select user_id , card.product_id as id , products.poster , products.stock as total , products.name as name , products.price as price , card.stock from card join products on products.id = card.product_id where user_id = $1 order by card.id',[user_id])
  return result.rows
}

export const addCartModel = async (product_id,user_id) => {
  const result = await db.query('insert into card (product_id , user_id , stock) values ($1,$2,1) returning *',[product_id , user_id])
  return result.rows
}

export const deleteCartModel = async (user_id,product_id) => {
  const result = await db.query('delete from card where user_id = $1 and product_id = $2 returning *',[user_id,product_id])
  return result.rows
}

export const clearCartModel = async (user_id) => {
  const result = await db.query('delete from card where user_id = $1 returning *',[user_id])
  return result.rows
}

export const updateCartModel = async (id , user_id , stock) => {
  const result = await db.query('update card set stock = $1 where product_id = $2 and user_id = $3',[stock , id , user_id])
  return result.rows
}