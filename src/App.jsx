// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";
import Container from "react-bootstrap/Container";
import NavigationBar from "../src/components/NavigationBar.jsx";
import Carousel from "../src/components/Carousel.jsx";
import RegisterForm from "../src/components/RegisterForm.jsx";
import LoginForm from "../src/components/LoginForm.jsx";
import { AuthProvider, useAuth } from "../src/AuthContext.jsx";
import Catalog from "../src/pages/Catalog.jsx";


function Private({ children }) {
  const { isAuth } = useAuth();
  return isAuth ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <NavigationBar />
        <Container className="py-4">
          <Routes>
            <Route path="/" element={<Carousel />} />
            <Route path="/register" element={<RegisterForm />} />
            <Route path="/login" element={<LoginForm />} />
            <Route path="/perfil" element={<Private><div className="text-white">Perfil</div></Private>} />
            <Route path="*" element={<div className="text-white">404 <Link to="/">Inicio</Link></div>} />
            <Route path="/" element={<Carousel />} />
            <Route path="/juegos" element={<Catalog />} />
          </Routes>
        </Container>
      </BrowserRouter>
    </AuthProvider>
    
  );
}
