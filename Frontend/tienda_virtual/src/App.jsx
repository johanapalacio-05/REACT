import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './components/Home/Home'
import Login from './components/Auth/Login'
import Register from './components/Auth/Register'
import PrivateRoute from './components/PrivateRoute'
import { AuthProvider } from './components/Context/AuthContext'
import AdminPanel from './components/pages/Admin'
import ContactoPage from './components/pages/ContactoPage'
import ProductosPage from './components/pages/ProductosPage'
import CategoriaPage from './components/pages/CategoriaPage'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='/contacto' element={<ContactoPage />} />
          <Route path='/productos' element={<ProductosPage />} />
          <Route path='/Categorias' element={<CategoriaPage />} />
          <Route path='/admin' element={
            <PrivateRoute rolRequerido='admin'>
              <AdminPanel />
            </PrivateRoute>
          } />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App