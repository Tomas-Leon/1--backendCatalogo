import { Router } from "express";
import {
  crearProducto,
  prueba,
  obtenerProductos,
  obtenerProductoPorId,
  borrarProductoPorId,
  actualizarProductoPorId,
} from "../controllers/producto.controllers.js";
import validacionProductos from "../middlewere/validarProductos.js";

const router = Router();

router.route("/prueba").get(prueba);
router
  .route("/")
  .post(validacionProductos, crearProducto)
  .get(obtenerProductos);
router
  .route("/:id")
  .get(obtenerProductoPorId)
  .delete(borrarProductoPorId)
  .put(validacionProductos, actualizarProductoPorId);

export default router;
