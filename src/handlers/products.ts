import { Request, Response } from "express";
import Product from "../models/Products.model";

export const getProducts = async (req: Request, res: Response) => {
    try {
        const products = await Product.findAll();//retorna todos los productos
        res.json({data: products});
    } catch (error) {
        console.log(error);
    }
}

export const getProductById = async (req: Request, res: Response) => {
    try {
        const {id} = req.params
        const product = await Product.findByPk(id);//retorna el producto con el id especificado

        //validar si el producto existe
        if(!product){
            return res.status(404).json({error: "Producto no encontrado"});
        }
        res.json({data: product});

    } catch (error) {
        console.log(error);
    }  
}

export const createProduct = async (req: Request, res: Response) => {
  try {
    const product = await Product.create(req.body); //guarda los datos y retorna cuando esté insertado
    res.json({ data: product });
  } catch (error) {
    console.log(error);
  }
};
