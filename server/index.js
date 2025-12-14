import express from "express"
import bodyParser from "body-parser"
import cors from "cors"
import mongoose from "mongoose"
import dotenv from "dotenv"
import helmet from "helmet" //it improves security  (XSS security , Clickjacking , MIME sniffing,info leakage)
import morgan from "morgan" // (HTTP request logger middleware ) -> It logs (Request method , URL ,Status code ,Response time)
import clientRoutes from "./routes/client.js"
import salesRoutes from "./routes/sales.js"
import managementRoutes from "./routes/management.js"
import generalRoutes from "./routes/general.js"

// Configuration
dotenv.config();
const app = express();
app.use(express.json())
app.use(helmet())
app.use(helmet.crossOriginEmbedderPolicy({policy:"cross-origin"}))
app.use(morgan("common"))
app.use(express.urlencoded({extended:false}))
app.use(cors());


/* ROUTES */

app.use("/client" ,  clientRoutes);
app.use("/general",  generalRoutes);
app.use("/management",  managementRoutes);
app.use("/sales",   salesRoutes);