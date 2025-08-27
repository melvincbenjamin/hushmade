import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { useCart } from "../contexts/CartContexts";

const Cart = () => {
  const { cartItems, removeFromCart, clearCart, addToCart } = useCart();

  // Calculate total
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <Container className="py-5">
      <h3 className="fw-bold mb-4 text-center">🛒 Your Cart</h3>

      {cartItems.length === 0 ? (
        <p className="text-center text-muted">Your cart is empty.</p>
      ) : (
        <>
          <Row className="g-4">
            {cartItems.map((item) => (
              <Col md={6} lg={4} key={item.id}>
                <Card className="h-100 shadow-sm border-0">
                  <Card.Img
                    variant="top"
                    src={item.img}
                    alt={item.name}
                    style={{ height: "200px", objectFit: "cover" }}
                  />
                  <Card.Body className="text-center">
                    <Card.Title>{item.name}</Card.Title>
                    <Card.Text>{item.desc}</Card.Text>
                    <h6 className="fw-bold">
                      ₦{item.price.toLocaleString()}
                    </h6>
                    <p className="fw-semibold">
                      Quantity: {item.quantity}
                    </p>

                    {/* Quantity Controls */}
                    <div className="d-flex justify-content-center gap-2 mb-3">
                      <Button
                        variant="outline-dark"
                        size="sm"
                        onClick={() =>
                          removeFromCart(item.id)
                        }
                      >
                        -
                      </Button>
                      <Button
                        variant="outline-dark"
                        size="sm"
                        onClick={() => addToCart(item)}
                      >
                        +
                      </Button>
                    </div>

                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>

          {/* Cart Summary */}
          <div className="text-center mt-5">
            <h4>Total: ₦{total.toLocaleString()}</h4>
            <div className="d-flex justify-content-center gap-3 mt-3">
              <Button variant="secondary" onClick={clearCart}>
                Clear Cart
              </Button>
              <Button variant="success">Checkout</Button>
            </div>
          </div>
        </>
      )}
    </Container>
  );
};

export default Cart;
