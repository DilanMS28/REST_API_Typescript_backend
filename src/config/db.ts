import { Sequelize } from "sequelize";
import dotenv from "dotenv";

//obtener la configuracion de dotenv
dotenv.config()

const db = new Sequelize(process.env.DATABASE_URL!);

export default db;