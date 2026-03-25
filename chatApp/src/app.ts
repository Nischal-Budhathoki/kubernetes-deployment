import express, { urlencoded } from 'express'
import userRoutes from "./routes/userRoutes.js"
import clientRoutes from "./routes/cvRoutes.js"

const app = express();
app.use(express.json());
app.use(express.urlencoded({extended:false}));
app.use(express.static("uploads"));
app.use("/api/user", userRoutes)
app.use("/api/client", clientRoutes);

export default app