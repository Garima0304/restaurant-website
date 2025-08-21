import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { dbConnection } from "./database/dbConnection.js"; 
import { errorMiddleware } from "./error/error.js";
import reservationRouter from './routes/reservationRoute.js';
const app = express();

dotenv.config({ path: "./config/config.env"});

app.use(
    cors({
    origin: process.env.FRONTEND_URL,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    credentials: true,
})
);
app.use(express.json());//string to convert object using expree.json
app.use(express.urlencoded({ extended: true }));//to parse urlencoded data// dsts ks type
app.use('/api/v1/reservation', reservationRouter);

dbConnection();
app.use(errorMiddleware);
export default app;
