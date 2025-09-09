import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  onSnapshot,
  serverTimestamp,
  query,
  orderBy,
} from "firebase/firestore";

const Testimonials = () => {
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState({ name: "", feedback: "" });

  // ✅ Fetch reviews in real-time (sorted by createdAt if available)
  useEffect(() => {
    const q = query(collection(db, "reviews"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snapshot) => {
      const reviewsData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setReviews(reviewsData);
    });

    return () => unsub();
  }, []);

  // ✅ Submit new review
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newReview.name || !newReview.feedback) return;

    // Add review immediately with a "local timestamp" to avoid disappearing
    const tempReview = {
      id: Date.now().toString(), // fake ID for immediate render
      name: newReview.name,
      feedback: newReview.feedback,
      createdAt: { seconds: Math.floor(Date.now() / 1000) }, // local timestamp
      isTemp: true,
    };
    setReviews((prev) => [tempReview, ...prev]);

    // Push to Firestore
    await addDoc(collection(db, "reviews"), {
      name: newReview.name,
      feedback: newReview.feedback,
      createdAt: serverTimestamp(),
    });

    setNewReview({ name: "", feedback: "" });
  };

  return (
    <Container className="py-5">
      <h2 className="fw-bold text-center mb-4" style={{ color: "#000000" }}>
        What Our Customers Say
      </h2>

      {/* Review Form */}
      <Row className="mb-4 justify-content-center">
        <Col md={6}>
          <Card className="p-4 shadow-sm">
            <h5 className="fw-bold mb-3" style={{ color: "#000000" }}>
              Leave a Review
            </h5>
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Your Name</Form.Label>
                <Form.Control
                  type="text"
                  value={newReview.name}
                  onChange={(e) =>
                    setNewReview({ ...newReview, name: e.target.value })
                  }
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Your Feedback</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  value={newReview.feedback}
                  onChange={(e) =>
                    setNewReview({ ...newReview, feedback: e.target.value })
                  }
                  required
                />
              </Form.Group>
              <Button type="submit" variant="dark" className="w-100">
                Submit Review
              </Button>
            </Form>
          </Card>
        </Col>
      </Row>

      {/* Display Reviews */}
      <Row className="g-4">
        {reviews.map((review) => (
          <Col md={4} key={review.id}>
            <Card className="h-100 shadow-sm border-0 text-center p-3">
              <Card.Body>
                <Card.Title className="fw-bold">{review.name}</Card.Title>
                <Card.Text>"{review.feedback}"</Card.Text>
                {review.createdAt?.seconds && (
                  <small className="text-muted">
                    {new Date(review.createdAt.seconds * 1000).toLocaleString()}
                  </small>
                )}
                {review.isTemp && (
                  <small className="text-warning d-block">Saving...</small>
                )}
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Testimonials;
