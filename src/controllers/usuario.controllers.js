import Usuario from "../models/usuarios.js";

export const crearUsuario = async (req, res) => {
  try {
    res.send("desde la funcion crearUsuario");
  } catch (error) {
    console.log(error);
    res.status(500).json({ mensaje: "Error al crear el usuario" });
  }
};
