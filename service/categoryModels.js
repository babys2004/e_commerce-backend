import db from "../db.js";

export const getCategoriesModel = async () => {
  const result = await db.query('select id , name from categories');
  return result.rows
}


export const getProductsCategoriesModel = async (id) => {
  const result = await db.query('select categories.id as id , name from categories join products_categories on products_categories.category_id = categories.id where products_categories.product_id = $1',[id]);
  return result.rows
}

// export const newCategoryModel = async (category) => {
//   const result = await db.query(' insert into categories (name) values ($1) returning *',[category]);
//   return result.rows
// }

// export const updateModel = async (id,category) => {
//   const result = await db.query(' update from categories set name = $1 where id = $2 returning category',[category , id])
//   return result.rows
// }

// export const deleteCategoryModel = async (id) => {
//   const resultProducts = await db.query(' delete from products where category_id = $1 returning id , name',[id])
//   const resultCategory = await db.query(' delete from categories where id = $1 returning name',[id])
//   return [resultCategory.rows , resultProducts.rows]
// }