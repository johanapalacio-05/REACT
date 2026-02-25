//middlewares/auth.middleware.js
import jwt from "jsonwebtoken";
import User from "../models/User.js";

//verificar el token y consulta el usuario actualizado en BD
export const verificarToken = async (req, res, next)=>{
    try {
        const authHeader = req.headers ["authorization"];

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({message:"token requerido"});
        }

        const token = authHeader.split(" ")[1];

        //Decodifica el token 
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        //consulta el usuario actualizado en la BD (por si cambio el rol o fue eliminado)
        const usuario = await User.findById(decoded.id).select("-Password");
        if (!usuario) {
            return res.status(401).json({message:"usuario no encontrado"});
        }

        //Guardamos el usuario completo en req para usarlo en los controladores 
        req.usuario = usuario;
        next();
    } catch (error) {
        if (error.name === "TokenExpiredError") {
            return res.status(401).json({message:"token expirado, inicia sesion nuevamente"});
        }
        if (error.name === "JsonWebTokenError") {
            return res.status(401).json({message:"token invalido"});
        }
        res.status(500).json({message:"error en la autenticacion", error:error.message});
    }
};

//solo administradores
export const soloAdmin = (req, res, next)=>{
    if (req.usuario?.rol !== "admin") {
        return res.status(403).json({message:"acceso denegado: se requiere el rol admin"});
    }
    next();
};

//solo usuarios
export const soloUser = (req, res, next)=>{
    if (req.usuario?.rol !== "user") {
        return res.status(403).json({message:"acceso denegado: se requiere el rol user"});
    }
    next();
};