import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
const [usuario, setUsuario] = useState(null);

  // Al cargar la app, recuperar sesión guardada
useEffect(() => {
    const usuarioGuardado = localStorage.getItem("usuario");
    if (usuarioGuardado) {
    setUsuario(JSON.parse(usuarioGuardado));
    }
}, []);


const login = (datosUsuario) => {
    setUsuario(datosUsuario);
    localStorage.setItem("usuario", JSON.stringify(datosUsuario));
};

const logout = () => {
    setUsuario(null);
    localStorage.removeItem("usuario");
};

return (
    <AuthContext.Provider value={{ usuario, login, logout }}>
    {children}
    </AuthContext.Provider>
);
}

export function useAuth() {
const context = useContext(AuthContext);
if (!context) {
    throw new Error("useAuth debe usarse dentro de un AuthProvider");
}
return context;
}
