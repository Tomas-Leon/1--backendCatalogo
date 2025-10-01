import { Router } from "express";
import { crearUsuario, leerUsuarios, login} from "../controllers/usuario.controllers.js";
import validacionUsuario from "../middlewere/validarUsuario.js";

const router = Router();

router.route("/").post(validacionUsuario, crearUsuario).get(leerUsuarios);  
router.route('/login').post(login) //falta el controlador de login;
export default router;