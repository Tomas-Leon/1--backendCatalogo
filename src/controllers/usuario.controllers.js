import Usuario from "../models/usuarios.js";

export const crearUsuario = async (req, res) => {
  try {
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