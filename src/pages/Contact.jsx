import React, { useState } from "react";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  // handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // handle WhatsApp redirect
  const handleSubmit = (e) => {
    e.preventDefault();

    // your WhatsApp number (replace with yours)
    const phoneNumber = "2349094579266"; // Nigeria (+234)

    // encode message for WhatsApp
    const text = `Hello, my name is ${formData.name}.%0AEmail: ${formData.email}%0A%0A${formData.message}`;

    // WhatsApp URL
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${text}`;

    // open WhatsApp chat
    window.open(whatsappUrl, "_blank");
  };

  return (
    <Container className="py-5">
      <h3 className="fw-bold text-center mb-4" style={{ color: "#000000" }}>
        Contact Us
      </h3>

      <Row className="mb-5">
        {/* Contact Info */}
        <Col md={6}>
          <Card className="p-4 shadow-sm mb-4">
            <h5 className="fw-bold mb-3">Get in Touch</h5>
            <p>
              <strong>📍 Address:</strong> 123 Hush Street, Lagos, Nigeria
            </p>
            <p>
              <strong>📞 Phone:</strong> +2349094579266
            </p>
            <p>
              <strong>✉️ Email:</strong> emmaxshoes@gmail.com
            </p>

            {/* Social Links */}
            <div className="d-flex gap-3 mt-3">
              <a href="https://facebook.com" target="_blank" rel="noreferrer">
                <FaFacebook size={24} color="#1877F2" />
              </a>
              <a
                href="https://www.instagram.com/code_fannatic?igsh=MXI5M3p5Y254eGg5dQ=="
                target="_blank"
                rel="noreferrer"
              >
                <FaInstagram size={24} color="#E1306C" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer">
                <FaTwitter size={24} color="#1DA1F2" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                <FaLinkedin size={24} color="#0A66C2" />
              </a>
            </div>
          </Card>
        </Col>

        {/* Contact Form - sends to WhatsApp */}
        <Col md={6}>
          <Card className="p-4 shadow-sm">
            <h5 className="fw-bold mb-3">Send Us a Message on WhatsApp</h5>
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Name</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Message</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={4}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Button type="submit" variant="success" className="w-100">
                Send via WhatsApp
              </Button>
            </Form>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Contact;
