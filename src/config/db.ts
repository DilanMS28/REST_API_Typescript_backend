import { Sequelize } from "sequelize-typescript";
import dotenv from "dotenv";

//obtener la configuracion de dotenv
dotenv.config();

const db = new Sequelize(process.env.DATABASE_URL!, {
  models: [__dirname + "/../models/**/*.ts"],
  logging: false, //para que sequelize no muestre mensajes en consola
});

export default db;
