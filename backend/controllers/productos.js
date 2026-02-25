import Productos from "../models/Productos.js";

//crear el producto 
export const crearProducto= async (req, res)=> {
    try{
        const{productId,Nombre,Descripcion,Precio,imagen}=req.body;
        const newProduct=new Productos({
            productId,
            Nombre,
            Descripcion,
            Precio,
            imagen
        });
        await newProduct.save();
        res.status(201).json({message:"producto guardado con exito"});
    
    }catch (error){
        console.error("error al guardar el producto", error);
        res.status(400).json({message:"error al ingresar el producto"
        });

    }
};

//traer los datos de la base de datos 
export const obtenerProductos= async (req, res)=> {
    try {
        const Listarproductos = await Productos.find();
        res.json(Listarproductos);
    } catch (error){
        res.status(500).json({message:"error al obtener los productos"});
    }
};

//actualizar producto
export const actualizarProducto= async (req, res)=>{
    try {
        const {id}= req.params;
        const {productId,Nombre,Descripcion,Precio,imagen}= req.body;
        const productoActualizado= await Productos.findByIdAndUpdate(
            id,
            {productId,Nombre,Descripcion,Precio,imagen},
            {new:true}
        );
        if (!productoActualizado) {
            return res.status(404).json({message:"producto no encontrado"});
        }
        res.json({message:"producto actualizado con exito", producto: productoActualizado});
    } catch (error){
        res.status(500).json({message:"error al actualizar el producto", error:error.message});
    }
};

//eliminar producto
export const eliminarProducto= async (req, res)=>{
    try {
        const {id}= req.params;
        const productoEliminado= await Productos.findByIdAndDelete(id);
        if (!productoEliminado) {                       
            return res.status(404).json({message:"producto no encontrado"});
        }
        res.json({message:"producto eliminado con exito"});
    }
    catch (error){
        res.status(500).json({message:"error al eliminar el producto", error:error.message});
    }
};      

