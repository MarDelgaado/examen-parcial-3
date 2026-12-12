import {Request, Response } from "express";
import Brand from "../models/Brand";
//post para crear brand marca
export const createBrand=async (req: Request, res: Response) => {
  try{const{name, description}=req.body;

    //devuelve 400 si faltan campos obligatorios o pongan puros espacios
    if(!name || !description || name.trim() === "" || description.trim() === ""){
      return res.status(400).json({ 
        error: "nombre y descripcion son obligatorios y no pueden estar vacios" 
      });}

    const newBrand = await Brand.create({ name, description });
    
    //201 con el id autogenerado y datos guardados
    return res.status(201).json(newBrand);
  }catch (error){
    console.error(error);
    return res.status(500).json({ error: "error del intero servidor" });
  }};

//get obtener marcas con paginacion
export const getBrands = async (req: Request, res: Response) => {
  try{
    let{page,limit} =req.query;

    //conversion a numeros por valores por defecto
    const pageNum =parseInt(page as string) || 1;
    const limitNum =parseInt(limit as string) || 10;

    //lla validacion que se pide page 0 o limit 1 devuelve 400
    if (pageNum <= 0 || limitNum <= 1) {
      return res.status(400).json({ 
        error: "Los parámetros 'page' deben ser mayores a 0 y 'limit' mayor a 1." 
      });
    }

    const offset = (pageNum - 1) * limitNum;

    // chevar la db
    const { count, rows } = await Brand.findAndCountAll({
      order: [["id", "ASC"]], //orden de id
      limit: limitNum,
      offset: offset,
    });

    //calcu de todas las paginas
    const totalPages = Math.ceil(count / limitNum);

    //respuesta incluso sin nada bramds sera arreglo vacio
    return res.status(200).json({
      brands: rows,
      total: count,
      totalPages: totalPages,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "rrror interno en servidor" });
  }
};
