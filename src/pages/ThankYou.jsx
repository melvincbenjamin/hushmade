import React from "react";
import { Container, Card, Button } from "react-bootstrap";
import { FaCheckCircle } from "react-icons/fa";
import { Link } from "react-router-dom";

const ThankYou = () => {
  return (
    <Container className="py-5 d-flex justify-content-center align-items-center">
      <Card className="p-5 text-center shadow-lg" style={{ maxWidth: "500px" }}>
        <FaCheckCircle size={60} color="#28a745" className="mb-3" />
        <h3 className="fw-bold" style={{ color: "#228B22" }}>
          Thank You!
        </h3>
        <p className="mt-3">
          Your message has been sent successfully. <br />
          We’ll get back to you as soon as possible.
        </p>
        <Link to="/">
          <Button variant="dark" className="mt-3">
            Back to Home
          </Button>
        </Link>
      </Card>
    </Container>
  );
};

export default ThankYou;
