import React, { useState } from "react";
import { Container, Row, Col, Card, Button, Modal } from "react-bootstrap";
import { useCart } from "../contexts/CartContexts";  
import shoe1 from "../assets/shoe1.jpg";
import shoe2 from "../assets/shoe2.jpg";
import shoe3 from "../assets/shoe3.jpg";
import shoe4 from "../assets/shoe4.jpg";
import shoe5 from "../assets/shoe5.jpg";
import shoe6 from "../assets/shoe6.jpg";

const Products = () => {
  const { addToCart } = useCart();

  const [show, setShow] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleClose = () => setShow(false);
  const handleShow = (product) => {
    setSelectedProduct(product);
    setShow(true);
  };

  const categories = [
    {
      title: "Men’s",
      products: [
        { id: 1, name: "HUBBY Classic", desc: "Leather Black", price: 40000, img: shoe1 },
        { id: 2, name: "Urban Style", desc: "Suede Brown", price: 35000, img: shoe2 },
        { id: 3, name: "Executive Fit", desc: "Shiny Black", price: 45000, img: shoe3 },
        { id: 4, name: "Weekend Vibes", desc: "Canvas White", price: 30000, img: shoe4 },
        { id: 5, name: "Luxury Loafers", desc: "Brown Leather", price: 55000, img: shoe5 },
      ],
    },
    {
      title: "Ladies",
      products: [
        { id: 6, name: "Bella", desc: "Red Heels", price: 42000, img: shoe2 },
        { id: 7, name: "Diva", desc: "Golden Sandals", price: 38000, img: shoe3 },
        { id: 8, name: "Classic Pumps", desc: "Black Patent", price: 50000, img: shoe4 },
        { id: 9, name: "Street Chic", desc: "White Sneakers", price: 32000, img: shoe5 },
        { id: 10, name: "Summer Breeze", desc: "Floral Flats", price: 28000, img: shoe6 },
      ],
    },
    {
      title: "Children",
      products: [
        { id: 11, name: "Mini Hubby", desc: "Kids Black Shoes", price: 20000, img: shoe1 },
        { id: 12, name: "Playtime", desc: "Kids Sneakers", price: 25000, img: shoe2 },
        { id: 13, name: "School Days", desc: "Brown School Shoes", price: 18000, img: shoe3 },
        { id: 14, name: "Party Fun", desc: "Shiny Red", price: 22000, img: shoe4 },
      ],
    },
  ];

  return (
    <Container className="py-5">
      {categories.map((cat, index) => (
        <div key={index} className="mb-5">
          <h4 className="text-center mb-4 fw-bold">{cat.title}</h4>
          <Row className="g-4 justify-content-center">
            {cat.products.map((product) => (
              <Col md={4} sm={6} xs={12} key={product.id}>
                <Card className="h-100 text-center border-0 shadow-sm">
                  <Card.Img
                    variant="top"
                    src={product.img}
                    alt={product.name}
                    style={{ height: "200px", objectFit: "cover" }}
                  />
                  <Card.Body>
                    <Card.Title className="fw-bold">{product.name}</Card.Title>
                    <Card.Text className="text-muted">{product.desc}</Card.Text>
                    <p className="fw-bold">₦{product.price.toLocaleString()}</p>
                    <div className="d-flex flex-column gap-2">
                      <Button
                        variant="outline-dark"
                        size="sm"
                        className="fw-semibold"
                        onClick={() => handleShow(product)}
                      >
                        View details
                      </Button>
                      <Button
                        variant="success"
                        size="sm"
                        className="fw-semibold"
                        onClick={() => addToCart(product)}
                      >
                        Order now
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      ))}

      {/* View Details Modal */}
      <Modal show={show} onHide={handleClose} centered>
        {selectedProduct && (
          <>
            <Modal.Header closeButton>
              <Modal.Title>{selectedProduct.name}</Modal.Title>
            </Modal.Header>
            <Modal.Body className="text-center">
              <img
                src={selectedProduct.img}
                alt={selectedProduct.name}
                className="img-fluid mb-3"
                style={{ maxHeight: "250px", objectFit: "contain" }}
              />
              <p>{selectedProduct.desc}</p>
              <h5>₦{selectedProduct.price.toLocaleString()}</h5>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={handleClose}>
                Close
              </Button>
              <Button
                variant="success"
                onClick={() => {
                  addToCart(selectedProduct);
                  handleClose();
                }}
              >
                Add to Cart
              </Button>
            </Modal.Footer>
          </>
        )}
      </Modal>
    </Container>
  );
};

export default Products;
