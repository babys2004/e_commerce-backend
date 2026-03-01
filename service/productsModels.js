import db from "../db.js"

export const getAllProductsModel = async (search) => {
  let query = 'select id from products'
  let params = []
  if (search) {
    params.push(search)
    query += ` WHERE products.name LIKE '%' || $${params.length} || '%' `
  }
  
  const result = await db.query(query,params)
  return result.rowCount
}

export const getCardsModel = async (category_id) => {
  let query = 'SELECT p.id, p.name, p.poster, p.price, json_agg(c.name ORDER BY pc.position) AS categories FROM products p JOIN products_categories pc ON pc.product_id = p.id JOIN categories c ON c.id = pc.category_id'    
  let params = []
  if(category_id){
    query += ` WHERE EXISTS ( SELECT 1 FROM products_categories pc2 WHERE pc2.product_id = p.id AND pc2.category_id = $1 ) GROUP BY p.id ORDER BY MIN( CASE WHEN pc.category_id = $1 THEN pc.position END ) ASC `
    params.push(category_id)
  } else{
    query += ' GROUP BY p.id'
  }
  
  const result =await db.query(query,params)
  return result.rows
}

export const getCustomPageProductsModel = async ( page , search) => {

  let params = []

  let query = ` SELECT products.id, products.name, products.poster, products.price, json_agg(categories.name) AS categories FROM products JOIN products_categories ON products.id = products_categories.product_id JOIN categories ON categories.id = products_categories.category_id `

  if (search) {
    params.push(search)
    query += ` WHERE products.name ILIKE '%' || $${params.length} || '%' `
  }

  query += ` GROUP BY products.id `

  params.push((page - 1) * 8)
  query += ` LIMIT 8 OFFSET $${params.length} `

  const result = await db.query(query, params)
  return result.rows
}

export const getCustomPageProductsAdminModel = async ( page , sortType, order , search) => {

  let params = []
  let index = 1

  let query = ` SELECT products.id, products.name, products.poster, products.stock , products.price, json_agg(categories.name) AS categories FROM products JOIN products_categories ON products.id = products_categories.product_id JOIN categories ON categories.id = products_categories.category_id `

  if (search) {
    query += ` WHERE products.name ILIKE '%' || $${index} || '%' `
    params.push(search)
    index++
  }

  query += ` GROUP BY products.id `
  
  const sortOrder = order.toUpperCase() === "DESC" ? "DESC" : "ASC"
  query += ` ORDER BY ${sortType || 'products.id' } ` + sortOrder

  query += ` LIMIT 10 OFFSET $${index} `
  params.push((page - 1) * 10)

  const result = await db.query(query, params)
  return result.rows
}

export const getNewProductsModel = async () => {
  const result = await db.query(" SELECT products.id, products.name AS name, products.detail_poster as poster, products.price, json_agg(DISTINCT pc.url ORDER BY pc.url) AS image_url FROM products LEFT JOIN products_images pc ON pc.product_id = products.id GROUP BY products.id , products.name , products.detail_poster , products.price LIMIT 10 OFFSET 1")
  return result.rows
}

export const getPopularProductsModel = async () => {
  const result = await db.query(" SELECT p.id, p.name, p.poster , p.stock, p.price, json_agg(c.name ORDER BY pc.position) AS categories FROM products p JOIN products_categories pc ON pc.product_id = p.id JOIN categories c ON c.id = pc.category_id group by p.id , p.name , p.poster , p.stock , p.price order by p.stock asc limit 10  offset 0 ")
  return result.rows
}

export const getPublisherProductsModel = async (id,product_id) => {
  const result = await db.query(" SELECT products.id, products.detail_poster as poster, products.price FROM products where publisher = $1 and products.id != $2 LIMIT 10 OFFSET 1",[id,product_id])
  return result.rows
}

export const getRelatedProductsModel = async (id,product_id) => {
   const result = await db.query(` SELECT p.id, p.name , p.detail_poster as poster FROM products p JOIN products_categories pc ON pc.product_id = p.id WHERE pc.category_id = $1 and p.id != $2 ORDER BY pc.position ASC `, [id,product_id]); 
  return result.rows;
};

export const getProductsByCategoryModel = async (category_id) => {
  const result =await db.query('SELECT p.id, p.name, p.poster, p.price, json_agg(c.name ORDER BY pc.position) AS categories FROM products p JOIN products_categories pc ON pc.product_id = p.id JOIN categories c ON c.id = pc.category_id  WHERE EXISTS ( SELECT 1 FROM products_categories pc2 WHERE pc2.product_id = p.id AND pc2.category_id = $1 ) GROUP BY p.id ORDER BY MIN( CASE WHEN pc.category_id = $1 THEN pc.position END ) ASC' ,[category_id])
  return result.rows
}


export const getProductsByPublisherModel = async (publisher) => {
  const result =await db.query('SELECT p.id, p.name, p.poster, p.price, json_agg(c.name) AS categories FROM products p JOIN products_categories pc ON pc.product_id = p.id JOIN categories c ON c.id = pc.category_id  WHERE publisher = $1 GROUP BY p.id' ,[publisher])
  return result.rows
}


export const getProductModel = async (id) => {
  const result = await db.query(" SELECT products.id, products.name AS name , products.youtube_video  , products.about, TO_CHAR(products.release_date, 'yyyy-mm-dd') AS release_date, products.detail_poster as second_poster , products.price, json_agg(DISTINCT jsonb_build_object( 'id', publisher.id, 'name', publisher.name )) AS publisher, json_agg(distinct pc.url) AS image_url FROM products JOIN products_categories ON products.id = products_categories.product_id JOIN categories ON categories.id = products_categories.category_id join publisher on products.publisher = publisher.id LEFT JOIN products_images pc ON pc.product_id = products.id WHERE products.id = $1 GROUP BY products.id ", [id])
  return result.rows
}

export const getProductForUpdateModel = async (id) => {
  const result = await db.query(" SELECT products.id, products.stock , products.name AS name , products.price , products.youtube_video  , products.about, TO_CHAR(products.release_date, 'yyyy-mm-dd') AS release_date, products.detail_poster as second_poster , products.poster , publisher, json_agg(distinct pc.url) AS image_url FROM products JOIN products_categories ON products.id = products_categories.product_id JOIN categories ON categories.id = products_categories.category_id join publisher on products.publisher = publisher.id LEFT JOIN products_images pc ON pc.product_id = products.id WHERE products.id = $1 GROUP BY products.id ", [id])
  return result.rows
}

export const newProductModel = async (name,category_id , price , stock , poster , detail_poster , about , release_date , youtube_video , publisher , image_url) => {
  const product_id = await db.query(' insert into products (name , price , stock , poster , detail_poster , about , release_date , youtube_video,publisher) values ($1,$2,$3,$4,$5,$6,$7,$8,$9) returning id ',[name,price,stock,poster,detail_poster,about,release_date,youtube_video,publisher])
  const id = product_id.rows[0].id
  const products_categories = await db.query(' INSERT INTO products_categories (product_id, category_id,position) SELECT $1, unnest($2::int[]), generate_series(1, array_length($2,1))',[id,category_id])
  const products_images = await db.query('INSERT INTO products_images (product_id , url) SELECT $1, unnest($2 ::text[])',[id,image_url])
  return id
  
}

export const updateProductModel = async (name,price,poster,detail_poster,release_date,about,youtube_video,publisher,category_id,image_url,id) => {
  const result = await db.query('update products set name = $1, price = $2, poster = $3, detail_poster = $4, release_date = $5, about = $6, youtube_video = $7, publisher = $8 where id = $9 returning *',[name,price,poster,detail_poster,release_date,about,youtube_video,publisher,id])
  const deleteCategories = await db.query('delete from products_categories where product_id = $1',[id])
  const insertCategories = await db.query(' INSERT INTO products_categories (product_id, category_id) SELECT $1, unnest($2::int[])',[id,category_id])
  const deleteImages = await db.query('delete from products_images where product_id = $1',[id])
  const insertImages = await db.query('INSERT INTO products_images (product_id , url) SELECT $1, unnest($2 ::text[])',[id,image_url])
  return result.rows
}

export const deleteProductModel = async (id) => {
  const deleteImages = await db.query('delete from products_images where product_id = $1 returning url',[id])
  const deleteCategories = await db.query('delete from products_categories where product_id = $1',[id])
  const result = await db.query('delete from products where id = $1 returning poster , detail_poster',[id])
  const image_url = deleteImages.rows.map(row => row.url)
  image_url.push(result.rows[0].poster,result.rows[0].detail_poster)
  return image_url
} 