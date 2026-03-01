import db from '../db.js'

export const createOrderModel = async (userId,address,payment,totalPrice) => {
  const result = await db.query('insert into orders (user_id,address,payment,totalPrice) values ($1,$2,$3,$4) returning id',[userId,address,payment,totalPrice])
  return result.rows
}

export const getAllOrderModel = async () => {
 const result = await db.query("select orders.id , users.name , users.tel_phone , orders.address , orders.payment , orders.status , to_char(orders.date , 'yyyy-mm-dd' ) as create_date from orders join users on orders.user_id = users.id order by id desc")
 return result.rows
}

export const getCustomOrderModel = async (id) => {
 const result = await db.query("select orders.address , orders.totalPrice , orders.payment , orders.status , orders.id  , to_char(orders.date , 'yyyy-mm-dd' ) as create_date from orders join users on orders.user_id = users.id where users.id = $1 order by create_date desc",[id])
 return result.rows
}


export const postOrderItemsModel = async (order_id,product_id,stock,user_id) => {
  const result = await db.query('insert into orders_items (order_id, product_id, stock , user_id ) values ($1, $2, $3 , $4) returning *',[order_id, product_id, stock , user_id])
  const product_stock = await db.query('update products set stock = stock - $1 where id = $2 returning id',[stock,product_id])
  return result.rows
}

export const getOrderModel = async (id) => {
  const result = await db.query('select orders_items.stock , products.price , products.name  , products.poster from orders_items join products on products.id = orders_items.product_id where orders_items.order_id = $1',[id])
  return result.rows
} 

export const updateStatusModel = async (id,status) => {
  const result = await db.query('update orders set status = $1 where id = $2 returning id',[status,id])
  if(status == 'cancelled'){
    const order = await db.query('select orders_items.stock , products.id as product_id from orders_items join products on products.id = orders_items.product_id where orders_items.order_id = $1',[id])  
    order.rows.forEach(async (e) => {
        const product_stock = await db.query('update products set stock = stock + $1 where id = $2 returning id',[e.stock,e.product_id])
    })
  }
  return result.rows
}