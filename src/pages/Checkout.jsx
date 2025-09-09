import React from "react";
import { Container, Row, Col, Card, Button, Form } from "react-bootstrap";
import { useCart } from "../contexts/CartContexts";

const Checkout = () => {
  const { cart } = useCart();

  // Calculate total
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <Container className="py-5">
      <h3 className="fw-bold mb-4 text-center">Checkout</h3>

      <Row>
        {/* Order Summary */}
        <Col md={6} className="mb-4">
          <Card className="p-4 shadow">
            <h5 className="fw-bold mb-3">Order Summary</h5>
            {cart.length === 0 ? (
              <p>Your cart is empty.</p>
            ) : (
              <>
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="d-flex justify-content-between align-items-center border-bottom py-2"
                  >
                    <div>
                      <h6 className="mb-1">{item.name}</h6>
                      <small className="text-muted">
                        {item.quantity} × ₦{item.price.toLocaleString()}
                      </small>
                    </div>
                    <p className="fw-semibold mb-0">
                      ₦{(item.price * item.quantity).toLocaleString()}
                    </p>
                  </div>
                ))}
                <h5 className="mt-3 text-end fw-bold">
                  Total: ₦{totalPrice.toLocaleString()}
                </h5>
              </>
            )}
          </Card>
        </Col>

        {/* Payment Details */}
        <Col md={6}>
          <Card className="p-4 shadow">
            <h5 className="fw-bold mb-3">Payment Details</h5>
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>Full Name</Form.Label>
                <Form.Control type="text" placeholder="Enter your name" />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Email Address</Form.Label>
                <Form.Control type="email" placeholder="Enter your email" />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Address</Form.Label>
                <Form.Control type="text" placeholder="Delivery address" />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Payment Method</Form.Label>
                <Form.Select>
                  <option>Pay on Delivery</option>
                  <option>Credit / Debit Card</option>
                  <option>Bank Transfer</option>
                </Form.Select>
              </Form.Group>

              <Button variant="success" size="lg" className="w-100">
                Pay ₦{totalPrice.toLocaleString()}
              </Button>
            </Form>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Checkout;
