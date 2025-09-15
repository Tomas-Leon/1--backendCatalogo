import { body } from "express-validator";
import resultadoValidacion from "./resultadoValidacion.js";
import Producto from "../models/producto.js";  

const validacionProductos = [
  body("nombreProducto")
    .notEmpty()
    .withMessage("El nombre del producto es obligatorio")
    .isLength({ min: 2, max: 100 })
    .withMessage("El nombre del producto debe tener entre 2 y 100 caracteres")
    .custom(async (valor) => {
      const productoExistente = await Producto.findOne({ nombreProducto: valor });
      if (productoExistente) {
        throw new Error("Ya existe un producto con ese nombre");
      }
      return true;
    }),
  // todo: agregar agregar una validacion personalizada para verificar si el producto existe
  body("precio")
    .notEmpty()
    .withMessage("El precio es obligatorio")
    .isNumeric()
    .withMessage("El precio debe ser un numero")
    .custom((valor) => {
      if (valor >= 50 && valor <= 1000000) {
        return true;
      } else {
        throw new Error("El precio debe estar entre 50 y 1000000");
      }
    }),
  body("categoria")
    .notEmpty()
    .withMessage("La categoria es obligatoria")
    .isIn(["Infusiones", "Batidos", "Dulce", "Salado"])
    .withMessage(
      "La categoria no es valida, debe ser Infusiones, Batidos, Dulce o Salado"
    ),
    body("descripcion_breve")
    .notEmpty()
    .withMessage("La descripcion breve es obligatoria")
    .isString()
    .withMessage("La descripcion breve debe ser una cadena de texto")
    .isLength({ min: 5, max: 250 })
    .withMessage("La descripcion breve debe tener entre 5 y 250 caracteres"),
    body("descripcion_amplia")
    .notEmpty()
    .withMessage("La descripcion amplia es obligatoria")
    .isString()
    .withMessage("La descripcion amplia debe ser una cadena de texto")
    .isLength({ min: 10, max: 500 })
    .withMessage("La descripcion amplia debe tener entre 10 y 500 caracteres"),
    body("imagen")
    .notEmpty()
    .withMessage("La imagen es obligatoria")
    .isString()
    .withMessage("La imagen debe ser una cadena de texto")
    .matches(/^(https?:\/\/[\da-z\-\.]+\.[a-z]{2,6}(\/[\w\-]*)*\.(jpg|jpeg|png|webp))$/i)
    .withMessage("La imagen debe ser una URL valida que termine en jpg, jpeg, png o webp"),
  //luego de todas las validaciones llamo a la funcion que chequea si hubo errores 
  (req, res, next) => resultadoValidacion(req, res, next),
];

export default validacionProductos;
