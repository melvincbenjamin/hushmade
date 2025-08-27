import React from "react";
import { Container, Row, Col, Button, Card } from "react-bootstrap";

// Sample product images (replace with your real shoe images)
import shoe1 from "../assets/shoe1.jpg";
import shoe2 from "../assets/shoe2.jpg";
import shoe3 from "../assets/shoe3.jpg";
import shoe4 from "../assets/shoe4.jpg";
import shoe5 from "../assets/shoe5.jpg";
import shoe6 from "../assets/shoe6.jpg";
import shoe7 from "../assets/shoe7.jpg";
import shoe8 from "../assets/shoe8.jpg";
import homebg from "../assets/homebg.jpg"; 
import hush2 from "../assets/hush2.jpg";

const Home = () => {
  const products = [
    { src: shoe1, label: "Classic Leather Shoes" },
    { src: shoe2, label: "Casual Sneakers" },
    { src: shoe3, label: "Handmade Loafers" },
    { src: shoe4, label: "Elegant Heels" },
    { src: shoe5, label: "Elegant Heels" },
    { src: shoe6, label: "Elegant Heels" },
    { src: shoe7, label: "Elegant Heels" },
    { src: shoe8, label: "Elegant Heels" },
  ];

  return (
    <div>
      {/* ✅ Hero Section */}
      <section
        className="min-vh-100 text-white d-flex align-items-center hero-section"
        style={{
          backgroundImage: `url(${homebg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
        }}
      >
        {/* Dark overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.6)",
          }}
        ></div>

        {/* Centered Content */}
        <Container className="text-start text-md-start hero-text" style={{ position: "relative", zIndex: 2 }}>
          <h1
            className="fw-bold mb-3"
            style={{
              fontSize: "2.2rem", // mobile base
              textShadow: "1px 1px 0 white, -1px -1px 0 ",
              color: "#228B22",
            }}
          >
            HUSHCOBBLER
          </h1>
          <p className="lead mb-4 mx-auto mx-md-0" style={{ maxWidth: "600px" }}>
            Handcrafted shoes, made with passion. Order your perfect pair and step into elegance.
          </p>
          <a href="/products">
            <Button
              size="lg"
              className="fw-semibold text-white px-4 py-2"
              style={{ backgroundColor: "#228B22", borderColor: "#228B22" }}
            >
              Shop Now
            </Button>
          </a>
        </Container>
      </section>

      {/* ✅ About Section */}
      <div className="py-5 bg-light">
        <Container>
          <h2 className="mb-4 text-center fw-bold" style={{ color: "#228B22" }}>About Us</h2>
          <Row className="align-items-center">
            {/* Image first on mobile */}
            <Col xs={12} md={6} className="mb-4 mb-md-0 text-center">
              <img
                src={hush2}
                alt="About Hushcobbler"
                className="img-fluid w-100 rounded shadow"
                style={{ maxHeight: "400px", objectFit: "contain" }}
              />
            </Col>

            {/* Text */}
            <Col xs={12} md={6}>
              <p className="lead">
                At <span className="fw-bold" style={{ color: "#228B22" }}>Hushcobbler</span>, 
                footwear is not just protection — it’s identity, confidence, and elegance.
              </p>
              <p>
                Founded by <strong>Emmanuel Bassey</strong>, popularly known as 
                <span style={{ color: "#228B22", fontWeight: "bold" }}> HushCobbler or HushMade</span>, 
                our mission is to craft versatile, handcrafted footwear blending tradition with modern design.
              </p>
              <p>
                Our shoes <em>beautify your steps</em>, elevate your style, and make you stand out. 
                From casual wear to premium collections, every product is durable, comfortable, and original.
              </p>
              <p>
                We’re not just making footwear, we’re building confidence — one step at a time.
              </p>
            </Col>
          </Row>
        </Container>
      </div>

      {/* ✅ Why Shop Section */}
      <section className="py-5" style={{ backgroundColor: "#228B22" }}>
        <Container>
          <h2 className="text-white text-center fw-bold mb-4">Why Shop With Us?</h2>
          <p className="text-light text-center mb-5 mx-auto" style={{ maxWidth: "700px" }}>
            We guarantee premium quality, unmatched craftsmanship, and timely delivery right to your doorstep.
          </p>
          <Row className="g-4">
            <Col xs={12} md={4}>
              <Card className="h-100 text-center shadow-sm">
                <Card.Body>
                  <h5 className="fw-bold text-primary">Premium Quality</h5>
                  <p className="text-muted">
                    Every shoe is crafted with the finest materials for long-lasting wear and timeless style.
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col xs={12} md={4}>
              <Card className="h-100 text-center shadow-sm">
                <Card.Body>
                  <h5 className="fw-bold text-primary">Affordable Prices</h5>
                  <p className="text-muted">
                    Elegant shoes without breaking the bank — fashion meets affordability.
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col xs={12} md={4}>
              <Card className="h-100 text-center shadow-sm">
                <Card.Body>
                  <h5 className="fw-bold text-primary">Reliable Delivery</h5>
                  <p className="text-muted">
                    Swift delivery to your location, ensuring you step out in style, on time.
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ✅ Product Showcase */}
      <section className="py-5">
        <Container>
          <h2 className="text-center fw-bold mb-4" style={{ color: "#228B22" }}>Our Products</h2>
          <p className="text-center mb-5 text-muted">Browse our handcrafted collection designed for style and comfort.</p>
          <Row>
            {products.map((item, idx) => (
              <Col xs={12} sm={6} md={3} key={idx} className="mb-4">
                <Card className="h-100 shadow-sm" style={{ border: "2px solid #228B22" }}>
                  <Card.Img
                    variant="top"
                    src={item.src}
                    alt={item.label}
                    style={{ height: "200px", objectFit: "cover" }}
                  />
                  <Card.Body className="text-center">
                    <Card.Title>{item.label}</Card.Title>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* ✅ Styling */}
      <style>
        {`
          body, h1, h2, h3, h4, h5, h6, p, button, a, .btn, .card, .lead {
            font-family: "Times New Roman", Times, serif !important;
          }

          /* Mobile hero text */
@media (max-width: 768px) {
section.hero-section {
    min-height: 60vh; /* reduce height from 100vh to 60vh */
  }
  .hero-text {
    margin-top: -300px; /* move text upward */
  }
  .hero-text h1 {
    font-size: 2rem !important;
  }
  .hero-text p {
    font-size: 1rem !important;
  }
}

          /* Larger screens */
          @media (min-width: 992px) {
            .hero-text h1 {
              font-size: 3.5rem !important;
            }
          }
        `}
      </style>
    </div>
  );
};

export default Home;
