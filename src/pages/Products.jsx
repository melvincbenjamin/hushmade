// src/pages/Products.jsx
import React, { useEffect, useState } from "react";
import {
  Container, Row, Col, Card, Button, Modal,
  Badge, Spinner, Alert
} from "react-bootstrap";
import { useCart } from "../contexts/CartContexts";
import { supabase } from "../supabaseClient";

const Products = () => {
  const { addToCart, cart } = useCart();

  const [products, setProducts] = useState([]);
  const [show, setShow] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  // Spinner & Success Message
  const [loadingId, setLoadingId] = useState(null);
  const [successMsg, setSuccessMsg] = useState("");
  const [err, setErr] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("id", { ascending: false }); // ✅ changed here

      if (error) {
        console.error(error);
        setErr("⚠️ Failed to load products.");
      } else {
        setProducts(data || []);
      }
      setLoading(false);
    };

    fetchProducts();
  }, []);

  const handleClose = () => setShow(false);
  const handleShow = (product) => {
    setSelectedProduct(product);
    setShow(true);
  };

  // Add to Cart with spinner + success
  const handleAddToCart = (product) => {
    setLoadingId(product.id);
    setTimeout(() => {
      addToCart(product);
      setLoadingId(null);
      setSuccessMsg(`✅ ${product.name} added to cart!`);
      setTimeout(() => setSuccessMsg(""), 2000);
    }, 1000);
  };

  return (
    <Container className="py-4">
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center mb-4 gap-2">
        <h3 className="fw-bold mb-0" style={{ color: "#000000" }}>
          Our Products
        </h3>
        <Button variant="dark" href="/carts" className="fw-semibold">
          Cart <Badge bg="light" text="dark">{cart.length}</Badge>
        </Button>
      </div>

      {err && <Alert variant="danger" className="text-center">{err}</Alert>}
      {successMsg && <Alert variant="success" className="text-center fw-semibold">{successMsg}</Alert>}

      {loading ? (
        <div className="text-center py-5">
          <Spinner animation="border" />
          <p>Loading products...</p>
        </div>
      ) : (
        <Row className="g-3 justify-content-center">
          {products.length === 0 ? (
            <p className="text-center text-muted">No products available.</p>
          ) : (
            products.map((product) => (
              <Col xs={12} sm={6} md={4} key={product.id}>
                <Card className="h-100 text-center border-0 shadow-sm">
                  {product.image && (
                    <Card.Img
                      variant="top"
                      src={product.image}
                      alt={product.name}
                      style={{ height: "200px", objectFit: "cover" }}
                    />
                  )}
                  <Card.Body>
                    <Card.Title className="fw-bold fs-6">{product.name}</Card.Title>
                    <Card.Text className="text-muted small">
                      {product.description}
                    </Card.Text>
                    <p className="fw-bold mb-2">
                      ₦{Number(product.price).toLocaleString()}
                    </p>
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
                        onClick={() => handleAddToCart(product)}
                        disabled={loadingId === product.id}
                      >
                        {loadingId === product.id ? (
                          <>
                            <Spinner animation="border" size="sm" className="me-2" /> Adding...
                          </>
                        ) : (
                          "Order now"
                        )}
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))
          )}
        </Row>
      )}

      {/* Product Details Modal */}
      <Modal show={show} onHide={handleClose} centered>
        {selectedProduct && (
          <>
            <Modal.Header closeButton>
              <Modal.Title>{selectedProduct.name}</Modal.Title>
            </Modal.Header>
            <Modal.Body className="text-center">
              {selectedProduct.image && (
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="img-fluid d-block mx-auto"
                  style={{ maxHeight: "300px", objectFit: "contain" }}
                />
              )}
              <p className="mt-3">{selectedProduct.description}</p>
              <h5>₦{Number(selectedProduct.price).toLocaleString()}</h5>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={handleClose}>Close</Button>
              <Button
                variant="success"
                onClick={() => handleAddToCart(selectedProduct)}
                disabled={loadingId === selectedProduct?.id}
              >
                {loadingId === selectedProduct?.id ? (
                  <>
                    <Spinner animation="border" size="sm" className="me-2" /> Adding...
                  </>
                ) : (
                  "Add to Cart"
                )}
              </Button>
            </Modal.Footer>
          </>
        )}
      </Modal>
    </Container>
  );
};

export default Products;
