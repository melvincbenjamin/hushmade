import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import hushcobbler from "../assets/hushcobbler.webp";


const Footer = () => {
  return (
    <footer style={{ backgroundColor: "#000000" }} className="text-white pt-5 mt-5 pb-3">
      <div className="container">
        <div className="row">
          {/* Brand / About */}
          <div className="col-md-4 mb-4">
            <div className="d-flex align-items-center mb-2">
              <img
                src={hushcobbler}
                alt="logo"
                className="img-fluid"
                style={{ height: "30px", width: "30px", objectFit: "contain" }}
              />
              <h5 className="ms-2 mb-0 fw-bold">Hushcobbler</h5>
            </div>
            <p className="small">
              Your one-stop fashion marketplace for premium clothing,
              accessories, and much more. Shop smart, shop easy.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-4">
            <h6 className="fw-semibold mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li>
                <Link to="/products" className="text-white text-decoration-none">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/cart" className="text-white text-decoration-none">
                  Cart
                </Link>
              </li>
              <li>
                <Link to="/contacts" className="text-white text-decoration-none">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="col-md-4 mb-4">
            <h6 className="fw-semibold mb-3">Follow Us</h6>
            <div className="d-flex gap-3">
              <a href="#" className="text-white fs-5">
                <FaFacebookF />
              </a>
              <a href="#" className="text-white fs-5">
                <FaInstagram />
              </a>
              <a href="#" className="text-white fs-5">
                <FaTwitter />
              </a>
              <a href="#" className="text-white fs-5">
                <FaLinkedinIn />
              </a>
            </div>
          </div>
        </div>

        <hr className="border-light" />
        <p className="text-center small mb-0">
          &copy; {new Date().getFullYear()} Hushcobbler. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
