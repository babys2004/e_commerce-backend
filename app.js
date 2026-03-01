import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import productsRoutes from './routes/productsRoutes.js'
import usersRoutes from './routes/userRoutes.js'
import categoryRoutes from './routes/categoryRoutes.js'
import publisherRoutes from './routes/publisherRoutes.js'
import adminRoutes from './routes/adminRoutes.js'
import superadminRoutes from './routes/superadminRoutes.js'
import uploadRoutes from './routes/uploadRoutes.js'
import favouriteRoutes from './routes/favouriteRoutes.js'
import cartRoutes from './routes/cartRoutes.js'
import orderRoutes from './routes/orderRoutes.js'

import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:3000",
  })
);

app.use("/api/users", usersRoutes);
app.use("/api/products", productsRoutes);
app.use("/api/admins", adminRoutes);
app.use("/api/category", categoryRoutes);
app.use("/api/publisher", publisherRoutes);
app.use("/api/superadmin", superadminRoutes);
app.use("/api/upload", uploadRoutes);
app.use('/api/favourites',favouriteRoutes)
app.use("/api/cards",cartRoutes)
app.use("/api/orders",orderRoutes)


app.use("/uploads", express.static(path.join(__dirname, "uploads")));

export default app;
