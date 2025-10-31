import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom"

import { Categorias } from "./pages/Categorias"
import { Usuarios } from "./pages/Usuarios"
import GerenciarUsuarios from "./pages/Usuarios/Gerenciar"
import Login from "./pages/Login"
import DashboardLayout from "./components/Layout/DashboardLayout"

export const Rotas = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/"
                    element={<Login />}
                />
                <Route
                    path="/categorias/:id"
                    element={<Categorias />}
                />
                <Route
                    path="/usuarios"
                    element={<Usuarios />}
                />
                <Route
                    path="/usuarios/:id"
                    element={<GerenciarUsuarios />}
                />
                <Route
                    path="*"
                    element={<h1>404</h1>}
                />
                <Route
                path="/dashboard"
                element={<DashboardLayout />} 
                />
               
            </Routes>
        </BrowserRouter>
    )
}