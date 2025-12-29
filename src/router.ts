import {Router} from "express";
import { body } from "express-validator";
import { createProduct } from "./handlers/products";
import { handleInputErrors } from "./middleware";

const router = Router();

//Routing
router.get("/", (req, res) => {
    res.json("Desde get")
})


router.post("/", 

    //validacion de body
    body("name")
        .notEmpty().withMessage("El nombre de Producto no puede ir vacío"),

    body("price")
        .isNumeric().withMessage("Valor no válido")
        .notEmpty().withMessage("El precio de Producto no puede ir vacío")
        .custom(value => value > 0).withMessage("Precio negativo o no válido"), //permite hacer validaciones personalizadas
    handleInputErrors,
    createProduct
)

router.put("/", (req, res) => {
    res.json("Desde put")
})
router.patch("/", (req, res) => {
    res.json("Desde patch")
})
router.delete("/", (req, res) => {
    res.json("Desde delete")
})

export default router;