import dotenv from "dotenv";
dotenv.config();

import { Sequelize } from "sequelize";



export const connection = new Sequelize(
    process.env.DB_DATABASE,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        dialect: "postgres"
    }
)

export const connectDB = async () => {
    try {
        await connection.authenticate();
        console.log("Database connected successfully.");
    } catch (error) {
        console.error("Unable to connect to the database:", error.message);
    }
}