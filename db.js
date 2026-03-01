import pg from "pg"
import dotenv from 'dotenv'
dotenv.config()

const db = new pg.Client({
  user: process.env.DB_USER,
  host:process.env.DB_HOST,
  port: process.env.DB_PORT,
  database:process.env.DB_NAME,
  password:process.env.DB_PASSWORD
})

db.connect()

 export default db