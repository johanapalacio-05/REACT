import { useState } from 'react';
import { ShoppingCart, User, Menu, X } from 'lucide-react';
import { HashLink as Link } from 'react-router-hash-link';
import { useAuth } from '../Context/AuthContext';

function Navbar() {
    const [cartCount, setCartCount] = useState(0);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { usuario, logout } = useAuth();

    // Obtener iniciales del nombre
    const getIniciales = (nombre) => {
        if (!nombre) return '';
        return nombre.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    };

    return (
        <header className="bg-white shadow-lg sticky top-0 z-50">
            <nav className="container mx-auto px-4 py-4">
                <div className="flex justify-between items-center">

                    {/* Logo */}
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-linear-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-lg">T</span>
                        </div>
                        <span className="text-2xl font-bold bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                            TechStore Pro
                        </span>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-6">
                        <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 relative group">
                            Inicio
                            <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-blue-600"></span>
                        </Link>
                        <Link to="/productos" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 relative group">
                            Productos
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-200 group-hover:w-full"></span>
                        </Link>
                        <Link to="/categorias" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 relative group">
                            Categorias
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-200 group-hover:w-full"></span>
                        </Link>
                        <Link to="/contacto" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 relative group">
                            Contacto
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-200 group-hover:w-full"></span>
                        </Link>
                    </div>

                    {/* Cart and User Icons */}
                    <div className="flex items-center space-x-2">


                        {/* Cart Icon */}
                        <Link to="/carrito" className="relative group p-2.5 hover:bg-blue-50 rounded-xl transition-all duration-300 transform hover:scale-105">
                            <ShoppingCart className="w-6 h-6 text-gray-700 group-hover:text-blue-600 transition-all duration-300" />
                            {cartCount > 0 && (
                                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full min-w-5 h-5 flex items-center justify-center px-1 shadow-lg border-2 border-white animate-pulse">
                                    {cartCount}
                                </span>
                            )}
                        </Link>

                        {/* Usuario logueado o ícono de login */}
                        {usuario ? (
                            <div className="relative group">
                                <div className="w-9 h-9 bg-linear-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-md cursor-pointer">
                                    <span className="text-white text-sm font-bold">
                                        {getIniciales(usuario.Nombre)}
                                    </span>
                                </div>
                                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                                    <div className="px-4 py-3 border-b border-gray-100">
                                        <p className="text-sm font-semibold text-gray-800">{usuario.Nombre}</p>
                                        <p className="text-xs text-gray-500">{usuario.Gmail}</p>
                                    </div>
                                    <button
                                        onClick={logout}
                                        className="w-full text-left px-4 py-3 text-sm text-red-500 hover:bg-red-50 rounded-b-xl transition-colors"
                                    >
                                        Cerrar sesión
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <Link to="/login" className="relative group p-2.5 hover:bg-blue-50 rounded-xl transition-all duration-300 transform hover:scale-105">
                                <User className="w-6 h-6 text-gray-700 group-hover:text-blue-600 transition-all duration-300" />
                            </Link>
                        )}

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden p-2.5 hover:bg-blue-50 rounded-xl transition-all duration-300"
                        >
                            {mobileMenuOpen ? (
                                <X className="w-6 h-6 text-gray-700" />
                            ) : (
                                <Menu className="w-6 h-6 text-gray-700" />
                            )}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden mt-4 py-4 border-t border-gray-200">
                        <div className="flex flex-col space-y-4">
                            <Link to="/#inicio" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 py-2">Inicio</Link>
                            <Link to="/#productos" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 py-2">Productos</Link>
                            <Link to="/#categorias" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 py-2">Categorias</Link>
                            <Link to="/contacto" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 py-2">Contacto</Link>
                        </div>
                    </div>
                )}
            </nav>
        </header>
    );
}

export default Navbar;