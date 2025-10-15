// src/components/NavigationBar.jsx
import { Link } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import logo from "../assets/products/Pixel-Arcade-Retro.png"; // evita espacios
import "../styles/navbar.css";

function NavigationBar() {
  return (
    <Navbar expand="lg" fixed="top" className="navbar-glass">
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center gap-2">
          <img src={logo} alt="Pixel Arcade" height="32" className="rounded-1" />
          <span className="fw-semibold">Pixel Arcade</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <NavDropdown title="Juegos" id="basic-nav-dropdown">
              <NavDropdown.Item as={Link} to="/juegos">Explora nuestra lista</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/comunidades">Comunidades</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/canjear">Canjear código</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item as={Link} to="/about">Acerca de</NavDropdown.Item>
            </NavDropdown>

            <Nav.Link as={Link} to="/register">Registrarse</Nav.Link>
            <Nav.Link as={Link} to="/login">Iniciar sesión</Nav.Link>
            <Nav.Link as={Link} to="/juegos">Catálogo</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
export default NavigationBar;
