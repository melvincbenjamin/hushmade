import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { useCart } from "../contexts/CartContexts";

const Cart = () => {
  const { cart, removeFromCart, updateQuantity } = useCart();

  // Calculate total
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // ✅ WhatsApp integration
  const clientNumber = "2349094579266";
  const orderMessage = cart
    .map(
      (item) =>
        `• ${item.name} (${item.quantity} × ₦${item.price.toLocaleString()}) = ₦${(
          item.price * item.quantity
        ).toLocaleString()}`
    )
    .join("%0A"); // %0A = newline for WhatsApp

  const whatsappLink = `https://wa.me/${clientNumber}?text=Hello! I would like to place an order:%0A${orderMessage}%0A%0ATotal: ₦${totalPrice.toLocaleString()}`;

  return (
    <Container className="py-5">
      <h3 className="fw-bold mb-4 text-center">🛒 Your Shopping Cart</h3>

      {cart.length === 0 ? (
        <p className="text-center">Your cart is empty.</p>
      ) : (
        <>
          {/* Cart Items */}
          <Row className="g-4">
            {cart.map((item) => (
              <Col md={6} lg={4} key={item.id}>
                <Card className="h-100 shadow-sm">
                  {item.image && (
                    <Card.Img
                      variant="top"
                      src={item.image}
                      alt={item.name}
                      style={{ height: "200px", objectFit: "cover" }}
                    />
                  )}
                  <Card.Body>
                    <Card.Title>{item.name}</Card.Title>
                    <Card.Text className="text-muted">{item.description}</Card.Text>
                    <p className="fw-bold">₦{item.price.toLocaleString()}</p>

                    {/* Quantity Controls */}
                    <div className="d-flex align-items-center justify-content-between mb-3">
                      <div className="d-flex align-items-center gap-2">
                        <Button
                          variant="outline-dark"
                          size="sm"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          disabled={item.quantity <= 1}
                        >
                          -
                        </Button>
                        <span>{item.quantity}</span>
                        <Button
                          variant="outline-dark"
                          size="sm"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                        >
                          +
                        </Button>
                      </div>
                      <p className="fw-semibold mb-0">
                        Subtotal: ₦
                        {(item.price * item.quantity).toLocaleString()}
                      </p>
                    </div>

                    {/* Remove Item */}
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
          <Card className="mt-5 p-4 shadow">
            <h4 className="fw-bold text-center">
              Total: ₦{totalPrice.toLocaleString()}
            </h4>
            <div className="d-flex justify-content-between mt-3">
              <Button href="/products" variant="secondary" size="sm">
                Continue Shopping
              </Button>
              <Button
                as="a"
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                variant="success"
                size="sm"
              >
                Proceed to Order
              </Button>
            </div>
          </Card>
        </>
      )}
    </Container>
  );
};

export default Cart;
