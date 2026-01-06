import request from "supertest";
import server, {connectDB} from "../server";
import db from "../config/db";

// //agrupar pruebas agrupadas o relacionadas
// describe("Server Tests", () => {
//     it("Debería iniciar el servidor correctamente", () => {
//         //expect(1 + 1) => el argumento es la respuesta que espero, la expectativa
//         //toBe(2) => el argumento es el valor con el que comparo la expectativa 
//         expect(1 + 1).toBe(2)
//     })
// })

// describe("GET /api", () => {
//     it("Should send back a json response", async () => {
//         const res = await request(server).get("/api");
//         expect(res.status).toBe(200);
//         expect(res.headers["content-type"]).toMatch(/json/);
//         // console.log(res.body.msg);

//         expect(res.status).not.toBe(404);
//         expect(res.body.msg).not.toBe("Not found");
//     })
// })

jest.mock("../config/db");

describe("Connect to DB", () => {
    it("Should handle database connection error", async () => {
        //revisa la funcion authenticate del objeto db
        jest.spyOn(db, "authenticate").mockRejectedValueOnce(new Error("Hubo un error al conectar a la BD"))
        const consoleSpy = jest.spyOn(console, "log")

        await connectDB();

        expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining("Hubo un error al conectar a la BD"));
    })
})