import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { NavLink } from "react-router-dom"; // use NavLink for active state
import hushcobbler from "../assets/hushcobbler.webp";

function Navbars() {
  return (
    <Navbar expand="lg" bg="light" variant="light" className="shadow-sm">
      <Container>
        {/* Brand / Logo */}
        <Navbar.Brand as={NavLink} to="/" className="fw-bold d-flex align-items-center">
          <img src={hushcobbler} width={40} alt="Hushcobbler logo" className="me-2" />
          <span style={{ color: "#228B22" }}>HUSHCOBBLER</span>
        </Navbar.Brand>

        {/* Toggler for mobile */}
        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        {/* Collapsible content */}
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto custom-nav">
            <Nav.Link as={NavLink} to="/" end>Home</Nav.Link>
            <Nav.Link as={NavLink} to="/products">Products</Nav.Link>
            <Nav.Link as={NavLink} to="/carts">Carts</Nav.Link>
            <NavDropdown title="Admin" id="basic-nav-dropdown">
              <NavDropdown.Item as={NavLink} to="/updated">Update Product</NavDropdown.Item>
              <NavDropdown.Divider />
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>

      {/* ✅ Custom Styles */}
      <style>
        {`
          .custom-nav .nav-link {
            transition: color 0.3s ease;
          }
          /* Hover effect */
          .custom-nav .nav-link:hover,
          .custom-nav .dropdown-menu .dropdown-item:hover {
            color: #228B22 !important;
          }
          /* Active link stays green */
          .custom-nav .nav-link.active,
          .custom-nav .dropdown-menu .dropdown-item.active {
            color: #228B22 !important;
            font-weight: 600;
          }
          .navbar-brand span {
            font-weight: bold;
            letter-spacing: 1px;
          }
        `}
      </style>
    </Navbar>
  );
}

export default Navbars;
