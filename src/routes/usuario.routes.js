import { Router } from "express";
import { crearUsuario, leerUsuarios } from "../controllers/usuario.controllers.js";
import validacionUsuario from "../middlewere/validarUsuario.js";

const router = Router();

router.route("/").post(validacionUsuario, crearUsuario).get(leerUsuarios);  

export default router;