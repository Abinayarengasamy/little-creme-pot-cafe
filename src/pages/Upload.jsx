
import React from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './Upload.css';

const ProductUpload = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const data = Object.fromEntries(new FormData(form));

    const product = {
      ...data,
      features: form.querySelectorAll('[name="features"]:checked').length
        ? [...form.querySelectorAll('[name="features"]:checked')].map(i => i.value)
        : []
    };

    fetch('http://localhost:7010/upload', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product)
    })
      .then(res => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(() => {
        toast.success('Product uploaded successfully');
        form.reset();
        setTimeout(() => window.location.href = '/FetchProduct', 1000);
      })
      .catch(() => toast.error('Failed to upload product'));
  };

  return (
    <div className="upload-container">
      <ToastContainer />
      <form className="upload-form" onSubmit={handleSubmit}>
        <h2 className="upload-heading">Product Upload</h2>

        <label>Product Name</label>
        <input type="text" name="productName" className="upload-input" placeholder="Product name" required />

        <label>Product Image URL</label>
        <input type="url" name="productImage" className="upload-input" placeholder="Image URL" required />

        <label>Product Price</label>
        <input type="number" name="productPrice" className="upload-input" placeholder="Price" min="1" required />

        <label>Category</label>
        <select name="category" className="upload-input" required defaultValue="">
          <option value="" disabled>Select category</option>
          <option>Flowers</option>
          <option>Cakes</option>
          <option>Clothing</option>
          <option>Electronics</option>
          <option>Other</option>
        </select>

        <label>Description</label>
        <textarea name="description" className="upload-input" placeholder="Product description" required />

        <label>Product Status</label>
        <div>
          <label><input type="radio" name="status" value="Available" required /> Available</label>
          <label><input type="radio" name="status" value="Out of Stock" /> Out of Stock</label>
        </div>

        <label>Features</label>
        <div>
          <label><input type="checkbox" name="features" value="Delivery" /> Delivery</label>
          <label><input type="checkbox" name="features" value="Gift Wrapping" /> Gift Wrapping</label>
          <label><input type="checkbox" name="features" value="Discount" /> Discount</label>
        </div>

        <label>Quantity</label>
        <input type="number" name="quantity" className="upload-input" min="1" defaultValue="1" required />

        <label>Available Date</label>
        <input type="date" name="availableDate" className="upload-input" />

        <label>Supplier Email</label>
        <input type="email" name="supplierEmail" className="upload-input" placeholder="Email address" required />

        <button type="submit" className="upload-button">
          Upload Product
        </button>
      </form>
    </div>
  );
};

export default ProductUpload;
