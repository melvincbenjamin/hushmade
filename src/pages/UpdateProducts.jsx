import React, { useEffect, useState } from "react";
import { Container, Table, Button, Form, Modal, Spinner, Alert } from "react-bootstrap";
import { supabase } from "../supabaseClient"; // adjust path

export default function UpdateProduct() {
  const [products, setProducts] = useState([]);
  const [loadingList, setLoadingList] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");
  const [currentProduct, setCurrentProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: "", price: "", stock: "", description: "", image: "",
  });
  const [file, setFile] = useState(null);

  // Fetch products
  const loadProducts = async () => {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("id", { ascending: false });

    if (error) {
      console.error(error);
      setErr("⚠️ Failed to load products.");
    } else {
      setProducts(data || []);
    }
    setLoadingList(false);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const openModal = (product = null) => {
    setErr("");
    setCurrentProduct(product);
    if (product) {
      setFormData({
        name: product.name || "",
        price: product.price || "",
        stock: product.stock || "",
        description: product.description || "",
        image: product.image || "",
      });
      setFile(null);
    } else {
      setFormData({ name: "", price: "", stock: "", description: "", image: "" });
      setFile(null);
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setCurrentProduct(null);
    setFile(null);
    setFormData({ name: "", price: "", stock: "", description: "", image: "" });
  };

  // Upload file and return public URL
  const uploadFileAndGetUrl = async (fileToUpload) => {
    if (!fileToUpload) return null;
    const filePath = `products/${Date.now()}_${fileToUpload.name}`;
    const { error } = await supabase.storage
      .from("products-images")
      .upload(filePath, fileToUpload, { upsert: true });
    if (error) throw error;
    const { data } = supabase.storage.from("products-images").getPublicUrl(filePath);
    return data.publicUrl;
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      let imageUrl = formData.image || "";
      if (file) imageUrl = await uploadFileAndGetUrl(file);

      const payload = {
        name: formData.name,
        price: Number(formData.price),
        stock: formData.stock ? Number(formData.stock) : 0,
        description: formData.description || "",
        image: imageUrl,
      };

      if (currentProduct) {
        // update
        const { error } = await supabase.from("products").update(payload).eq("id", currentProduct.id);
        if (error) throw error;
      } else {
        // add new
        const { error } = await supabase.from("products").insert([payload]);
        if (error) throw error;
      }

      await loadProducts();
      setSaving(false);
      closeModal();
    } catch (e) {
      console.error(e);
      setErr("Failed to save product: " + e.message);
      setSaving(false);
    }
  };

  const handleDelete = async (prod) => {
    if (!window.confirm(`Delete ${prod.name}?`)) return;
    try {
      const { error } = await supabase.from("products").delete().eq("id", prod.id);
      if (error) throw error;
      setProducts(products.filter((p) => p.id !== prod.id));
    } catch (e) {
      console.error(e);
      alert("Delete failed: " + e.message);
    }
  };

  return (
    <Container className="my-5">
      <h2 className="mb-4">Manage Products</h2>
      {err && <Alert variant="danger">{err}</Alert>}

      <Button variant="success" className="mb-3" onClick={() => openModal(null)}>
        + Add Product
      </Button>

      {loadingList ? (
        <Spinner animation="border" />
      ) : (
        <Table bordered hover responsive>
          <thead>
            <tr>
              <th>Image</th><th>Name</th><th>Price (₦)</th>
              <th>Stock</th><th>Description</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr><td colSpan="6" className="text-center">No products found</td></tr>
            ) : (
              products.map((product) => (
                <tr key={product.id}>
                  <td>
                    {product.image ? (
                      <img src={product.image} alt={product.name} width="60" style={{ objectFit: "cover", borderRadius: 6 }} />
                    ) : (
                      <div style={{ width: 60, height: 60, background: "#e9e9e9", borderRadius: 6 }} />
                    )}
                  </td>
                  <td>{product.name}</td>
                  <td>{Number(product.price).toLocaleString()}</td>
                  <td>{product.stock ?? 0}</td>
                  <td>{product.description ?? ""}</td>
                  <td>
                    <Button variant="warning" size="sm" className="me-2" onClick={() => openModal(product)}>
                      Edit
                    </Button>
                    <Button variant="danger" size="sm" onClick={() => handleDelete(product)}>
                      Delete
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </Table>
      )}

      <Modal show={showModal} onHide={closeModal}>
        <Modal.Header closeButton>
          <Modal.Title>{currentProduct ? "Edit Product" : "Add Product"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Product Name</Form.Label>
            <Form.Control type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Price (₦)</Form.Label>
            <Form.Control type="number" value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Stock</Form.Label>
            <Form.Control type="number" value={formData.stock} onChange={e => setFormData({ ...formData, stock: e.target.value })} />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control as="textarea" rows={3} value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Image (upload from device)</Form.Label>
            <Form.Control type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
            {formData.image && !file && (
              <div className="mt-2">
                <small>Current image:</small><br />
                <img src={formData.image} alt="current" width={120} style={{ objectFit: "cover", borderRadius: 6 }} />
              </div>
            )}
            {file && <div className="mt-2"><small>New file selected: {file.name}</small></div>}
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={closeModal} disabled={saving}>Cancel</Button>
          <Button variant="success" onClick={handleSave} disabled={saving}>
            {saving ? <Spinner animation="border" size="sm" /> : (currentProduct ? "Update" : "Save")}
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}
