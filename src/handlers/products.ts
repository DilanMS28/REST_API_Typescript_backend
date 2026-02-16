import { Request, Response } from "express";
import Product from "../models/Products.model";

export const getProducts = async (req: Request, res: Response) => {
    try {
        const products = await Product.findAll({
            order: [["id","DESC"]]
        });//retorna todos los productos
        res.json({data: products});
    } catch (error) {
        console.log(error);
    }
}

export const getProductById = async (req: Request, res: Response) => {
    try {
        // const {id} = req.params
        const id = req.params.id as string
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
    res.status(201).json({ data: product });
  } catch (error) {
    console.log(error);
  }
};

export const updateProduct = async(req: Request, res: Response) => {
    try {

        //validar que el producto exista
        const id = req.params.id as string;
        const product = await Product.findByPk(id);

        if(!product){
            return res.status(404).json({error: "Producto no encontrado"});
        }

        //actualizar el producto
        await product.update(req.body);//actualiza el producto con los datos del body
        await product.save();//guarda los cambios en la base de datos
        res.json({data: product});

    } catch (error) {
        console.log(error);
    }
}

export const updateAvailability = async(req: Request, res: Response) => {
    try {

        //validar que el producto exista
        const id = req.params.id as string;
        const product = await Product.findByPk(id);

        if(!product){
            return res.status(404).json({error: "Producto no encontrado"});
        }

        //actualizar el producto
        // product.availability = req.body.availability; //actualiza la disponibilidad con el valor de la peticion body
        product.availability = !product.dataValues.availability; //cambia el valor de disponibilidad al opuesto
        await product.save();
        res.json({data: product});

    } catch (error) {
        console.log(error);
    }
}

export const deleteProduct = async(req: Request, res: Response) => {
    try {
        //validar que el producto exista
        const id = req.params.id as string;
        const product = await Product.findByPk(id);

        if(!product){
            return res.status(404).json({error: "Producto no encontrado"});
        }

        //eliminar el producto
        await product.destroy(); //elimina el producto de la base de datos
        res.json({data: "Producto eliminado correctamente"});
        
    } catch (error) {
        console.log(error);
    }
}