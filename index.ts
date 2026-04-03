import express, { Request, Response } from 'express';
import userRoutes from './routes/user.routes';
import { errorHandler } from './middlewares/errorhandler';
import { connectDB } from './config/db';
import dotenv from "dotenv";
import cors from "cors";
const swaggerUi = require("swagger-ui-express");
const YAML = require("yamljs");
const app = express();
const swaggerDocument = YAML.load("./swagger.yaml");
const cors = require('cors');

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}));

dotenv.config();

app.use(express.json());

// Connect to the database
connectDB();

// Routes
app.use('/', userRoutes);

// Handle errors
app.use(errorHandler);

app.get('/', (req: Request, res: Response) => {
    res.send('Hello World!');
});

app.listen(process.env.PORT || 5000, () => {
    console.log(`Server is running on http://localhost:${process.env.PORT || 5000}`);
});