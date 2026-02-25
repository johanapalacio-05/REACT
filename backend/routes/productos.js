import express from "express";
import { verificarToken, soloAdmin } from "../middlewares/auth.middleware.js";
import { obtenerProductos, 
         crearProducto, 
         actualizarProducto,
         eliminarProducto } from "../controllers/productos.js";

const router=express.Router();

//👤 ver productos (user y admin)
router.get("/", verificarToken, obtenerProductos);

// 👑 crear
router.post("/", verificarToken, soloAdmin, crearProducto);

// 👑 actualizar
router.put("/:id", verificarToken, soloAdmin, actualizarProducto);

// 👑 eliminar
router.delete("/:id", verificarToken, soloAdmin, eliminarProducto); 




export default router;