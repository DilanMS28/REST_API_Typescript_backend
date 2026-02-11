import express from "express";
import colors from "colors";
import cors, {CorsOptions} from "cors";
import morgan from "morgan";
import swaggerUi from "swagger-ui-express";
import swaggerSpec, {swaggerUiOptions} from "./config/swagger";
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

//permitir solicitudes/conexiones del cliente
const corsOptions: CorsOptions = {
    //origin: es quien está haciendo las peticiones
    origin: function(origin, callback){
        if(origin === process.env.FRONTEND_URL){
            // console.log("solicitu permitida desde: " + origin);
            callback(null, true);
        }else {
            // console.log("solicitu denegada desde: " + origin);
            callback(new Error("Error de Cors"), false)
        }
    }
}
server.use(cors(corsOptions));

//Leer datos de formularios
server.use(express.json());

//morgan para ver las peticiones en consola
server.use(morgan("dev"));

server.use("/api/products", router);

// server.get("/api", (req, res) => {
//     res.send({msg: "API is working properly"});
// })

//DOCS SWAGGER
server.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec, swaggerUiOptions));

//Levantar el servidor
export default server;