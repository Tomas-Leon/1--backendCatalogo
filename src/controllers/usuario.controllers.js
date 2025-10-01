import Usuario from "../models/usuarios.js";
import bcrypt from "bcrypt";

export const crearUsuario = async (req, res) => {
  try {
    const saltos = bcrypt.genSaltSync(10);
    const passwordEncriptada = bcrypt.hashSync(req.body.password, saltos);
    req.body.password = passwordEncriptada;
    const nuevoUsuario = new Usuario(req.body);
    await nuevoUsuario.save();
    res.status(201).json({mensaje: "Usuario creado correctamente"});
  } catch (error) {
    console.log(error);
    res.status(500).json({ mensaje: "Error al crear el usuario" });
  }
};

export const leerUsuarios = async (req, res) => {
  try {
    const ListaUsuarios = await Usuario.find()
    res.status(200).json(ListaUsuarios);
  } catch (error) {
    console.log(error);
    res.status(500).json({ mensaje: "Error al leer los usuarios" });
  }
}

export const login = async (req, res) => {
  try {
    const {email, password} = req.body
    // 1- VERIFICAR QUE EXISTE UN USIARIO CON EL EMAIL
    const usuarioBuscado = await Usuario.findOne({email})
    if (!usuarioBuscado){
      return res.status(400).json({mensaje: "Credenciales invalidas - email"})
    }
  // 2- VERIFICAR QUE LA CONTRASEÑA SEA CORRECTA
    const passwordEsCorrecta = bcrypt.compareSync(password, usuarioBuscado.password)
    if (!passwordEsCorrecta){
      return res.status(400).json({mensaje: "Credenciales invalidas - password"})
    }
    // 3- GENERAR UN TOKEN JWT
    // 4- ENVIAR EL TOKEN AL frontend
    
    res.status(200).json({mensaje: "Login correcto"})

    
  } catch (error) {
    console.log(error);
    res.status(500).json({ mensaje: "Error al iniciar sesion" });
  }}