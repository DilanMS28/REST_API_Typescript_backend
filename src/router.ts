import { Router } from "express";
import { body, param } from "express-validator";
import {
  createProduct,
  deleteProduct,
  getProductById,
  getProducts,
  updateAvailability,
  updateProduct,
} from "./handlers/products";
import { handleInputErrors } from "./middleware";

const router = Router();
/**
 * @swagger
 * components:
 *      schemas:
 *          Product:
 *             type: object
 *             properties:
 *              id:
 *                type: integer
 *                description: The Product ID
 *                example: 1
 *              name:
 *                type: string
 *                description: The Product Name
 *                example: Monitor Curso de 29 pulgadas
 *              price:
 *                type: number
 *                description: The Product Price
 *                example: 300
 *              availability:
 *                type: boolean
 *                description: The Product Availability
 *                example: True
 *
 */

//Routing

/**
 * @swagger
 * /api/products:
 *    get:
 *      summary: Get a list of products
 *      tags: [Products]
 *      description: Return a list of products.
 *      responses:
 *          200:
 *            description: Successfull response
 *            content:
 *              application/json:
 *                  schema:
 *                   type: array
 *                   items:
 *                      $ref: '#/components/schemas/Product'
 *
 */
router.get("/", getProducts);

//routing dinámico (parámetro)
/**
 * @swagger
 * /api/products/{id}:
 *  get:
 *     summary: Get a product by ID
 *     tags:
 *        - Products
 *     descripttion: Return a product based on its unique ID
 *     parameters:
 *      - in: path
 *        name: id
 *        description: The ID of the product to retrieve
 *        required: true
 *        schema:
 *          type: integer
 *     responses:
 *        200:
 *          description: Successfull response
 *          content:
 *              application/json:
 *                  schema:
 *                      $ref: '#/components/schemas/Product'
 *        404:
 *          description: Product not found
 *        400:
 *          description: Bad request - Invalid ID
 *
 */
router.get(
  "/:id",
  param("id").isInt().withMessage("ID no válido"),
  handleInputErrors, //uso del middleware para procesar los errores de validacion
  getProductById,
);

/**
 * @swagger
 * /api/products:
 *  post:
 *   summary: Create a new product
 *   tags:
 *     - Products
 *   description: Return a new record in the database
 *   requestBody:
 *      required: true
 *      content:
 *          application/json:
 *              schema:
 *                  type: object
 *                  properties:
 *                     name:
 *                      type: string
 *                      example: Monitor Curso de 29 pulgadas
 *                     price:
 *                      type: number
 *                      example: 450
 *   responses:
 *     201:
 *      description: Product created successfully
 *     400:
 *      description: Bad request - Invalid input data
 *
 */
router.post(
  "/",

  //validacion de body
  body("name")
    .notEmpty()
    .withMessage("El nombre de Producto no puede ir vacío"),

  body("price")
    .isNumeric()
    .withMessage("Valor no válido")
    .notEmpty()
    .withMessage("El precio de Producto no puede ir vacío")
    .custom((value) => value > 0)
    .withMessage("Precio negativo o no válido"), //permite hacer validaciones personalizadas
  handleInputErrors,
  createProduct,
);

/**
 * @swagger
 * /api/products/{id}:
 *  put:
 *    summary: Update a product with user input
 *    tags:
 *      - Products
 *    description: Return the updated product
 *    parameters:
 *      - in: path
 *        name: id
 *        description: The ID of the product to retreive
 *        required: true
 *        schema:
 *           type: integer
 *    requestBody:
 *      required: true
 *      content:
 *          application/json:
 *              schema:
 *                  type: object
 *                  properties:
 *                      name:
 *                          type: string
 *                          example: Monitor Curso de 29 pulgadas
 *                      price:
 *                          type: number
 *                          example: 300
 *                      availability:
 *                          type: boolean
 *                          example: true
 *    responses:
 *      200:
 *          description: Successfull response
 *          content:
 *              application/json:
 *                 schema:
 *                      $ref: '#/components/schemas/Product'
 *      400:
 *          description: Bad request - Invalid ID or Invalid input data
 *      404:
 *          description: Product not found
 */
router.put(
  "/:id",
  //validacion de body
  param("id").isInt().withMessage("ID no válido"),

  body("name")
    .notEmpty()
    .withMessage("El nombre de Producto no puede ir vacío"),

  body("price")
    .isNumeric()
    .withMessage("Valor no válido")
    .notEmpty()
    .withMessage("El precio de Producto no puede ir vacío")
    .custom((value) => value > 0)
    .withMessage("Precio negativo o no válido"), //permite hacer validaciones personalizadas

  body("availability")
    .isBoolean()
    .withMessage("Valor no válido para disponibilidad"),
  handleInputErrors,
  updateProduct,
);

/**
 * @swagger
 * /api/products/{id}:
 *  patch:
 *    summary: Update Product availability
 *    tags:
 *      - Products
 *    description: Returns the updated availability
 *    parameters:
 *      - in: path
 *        name: id
 *        description: The ID of the product to retreive
 *        required: true
 *        schema:
 *          type: integer
 *    responses:
 *      200:
 *          description: Successfull response
 *          content:
 *              application/json:
 *                 schema:
 *                      $ref: '#/components/schemas/Product'
 *      400:
 *          description: Bad request - Invalid ID
 *      404:
 *          description: Product not found
 */

router.patch(
  "/:id",
  param("id").isInt().withMessage("ID no válido"),
  handleInputErrors,
  updateAvailability,
);

/**
 * @swagger
 * /api/products/{id}:
 *  delete:
 *    summary: Deletes a product by a given ID
 *    tags:
 *      - Products
 *    description: Returns a confirmation message
 *    parameters:
 *      - in: path
 *        name: id
 *        description: The ID of the product to delete
 *        required: true
 *        schema:
 *          type: integer
 * 
 *    responses:
 *      200:
 *        description: Product deleted successfully
 *        content:
 *          application/json:
 *              schema:
 *                type: string
 *                value: "Producto eliminado correctamente"
 *      400:
 *        description: Bad request - Invalid ID
 *      404:
 *        description: Product not found
 */
router.delete(
  "/:id",
  param("id").isInt().withMessage("ID no válido"),
  handleInputErrors,
  deleteProduct,
);

export default router;
