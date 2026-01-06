import express from "express";
import colors from "colors";
import router from "./router";
import db from "./config/db";

//conectar a base de datos 
export async function connectDB(){
    try {
        await db.authenticate();//autenticar a la bd
        db.sync()
        console.log(colors.blue("Conexión exitosa a la base de datos"));
    } catch (error) {
        // console.log(error);
        console.log(colors.red.white("Hubo un error al conectar a la BD"));
    }
}
connectDB();

//Instancia de express
const server = express();

//Leer datos de formularios
server.use(express.json());

server.use("/api/products", router);

server.get("/api", (req, res) => {
    res.send({msg: "API is working properly"});
})

export default server;