import db from "../db.js";

export const getPublishersModel = async () => {
  const result = await db.query('select id , name from publisher');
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