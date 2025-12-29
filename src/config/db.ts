import { Sequelize } from "sequelize-typescript";
import dotenv from "dotenv";

//obtener la configuracion de dotenv
dotenv.config()

const db = new Sequelize(process.env.DATABASE_URL!, {models: [__dirname + "/../models/**/*.ts"]});

export default db;