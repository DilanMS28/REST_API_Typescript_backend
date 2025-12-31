import {exit} from 'node:process';
import db from '../config/db';

const clearDB = async () => {
    try {
        await db.sync({ force: true }); // Elimina y vuelve a crear las tablas de la bd
        console.log("Datos eliminados correctamente!");
        exit(0); // Salir con código de éxito
        
    } catch (error) {
        console.log(error);
        exit(1); // Salir con código de error
    }
}

if(process.argv[2] === "--clear") {
    clearDB();
}