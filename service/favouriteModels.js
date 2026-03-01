import db from '../db.js'

export const getFavouriteModel = async (user_id) => {
  const result = await db.query("select favourites.user_id , products.id , products.name as name , products.about , products.poster , price , json_agg(categories.name) as categories from products join products_categories on products.id = products_categories.product_id join categories on categories.id = products_categories.category_id join favourites on favourites.product_id = products.id where user_id = $1 group by products.id , user_id ",[user_id])
  return result.rows
}

export const addFavouriteModel = async (product_id,user_id) => {
  const result = await db.query('insert into favourites (product_id , user_id) values ($1,$2) returning *',[product_id , user_id])
  return result.rows
}

export const deleteFavouriteModel = async (user_id,product_id) => {
  const result = await db.query('delete from favourites where user_id = $1 and product_id = $2 returning *',[user_id,product_id])
  return result.rows
}