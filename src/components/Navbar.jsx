import { useState } from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { NavLink } from "react-router-dom";
import hushcobbler from "../assets/hushcobbler.webp";

function Navbars() {
  const [expanded, setExpanded] = useState(false);
  const [show, setShow] = useState(false);

  const handleToggle = (nextShow) => {
    setShow(nextShow); // explicitly control open/close
  };

  return (
    <Navbar
      expand="lg"
      bg="light"
      variant="light"
      className="shadow-sm"
      fixed="top"
      expanded={expanded}
      onToggle={() => setExpanded(!expanded)}
    >
      <Container>
        {/* Brand / Logo */}
        <Navbar.Brand
          as={NavLink}
          to="/"
          className="fw-bold d-flex align-items-center"
          onClick={() => setExpanded(false)} // close on click
        >
          <img
            src={hushcobbler}
            width={40}
            alt="Hushcobbler logo"
            className="me-2"
          />
          <span style={{ color: "#000000" }}>HUSHCOBBLER</span>
        </Navbar.Brand>

        {/* Toggler for mobile */}
        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        {/* Collapsible content */}
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto custom-nav">
            <Nav.Link as={NavLink} to="/" end onClick={() => setExpanded(false)}>
              Home
            </Nav.Link>
            <Nav.Link as={NavLink} to="/products" onClick={() => setExpanded(false)}>
              Products
            </Nav.Link>
            <Nav.Link as={NavLink} to="/carts" onClick={() => setExpanded(false)}>
              Carts
            </Nav.Link>
            <Nav.Link as={NavLink} to="/testimonials" onClick={() => setExpanded(false)}>
              Testimonials
            </Nav.Link>
            <Nav.Link as={NavLink} to="/contact" onClick={() => setExpanded(false)}>
              Contact
            </Nav.Link>
            <NavDropdown
      title="Admin"
      id="basic-nav-dropdown"
      show={show}
      onToggle={handleToggle}
    >
      <NavDropdown.Item as={NavLink} to="/updated" onClick={() => setShow(false)}>
        Update Product
      </NavDropdown.Item>
      <NavDropdown.Divider />
    </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>

      {/* ✅ Custom Styles */}
      <style>
        {`
          body {
            padding-top: 70px; /* prevents content hiding under fixed navbar */
          }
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
