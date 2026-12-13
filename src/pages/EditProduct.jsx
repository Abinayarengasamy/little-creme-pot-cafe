
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import './EditProduct.css';

const EditUpload = () => {

  const { id } = useParams();

  const [product, setProduct] = useState({});

  useEffect(() => {
    axios.get(`http://localhost:7010/getone/${id}`)
      .then(response => setProduct(response.data))
      .catch(err => console.log(err));
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;

    const updatedProduct = {
      productName: form.productName.value,
      productImage: form.productImage.value,
      productPrice: form.productPrice.value,
    };

    axios.patch(`http://localhost:7010/edit/${id}`, updatedProduct)
      .then(() => {
        alert('Product Updated Successfully');
        window.location.href = '/FetchProduct';
      })
      .catch(err => console.log(err));
  };

  return (
    <div className="edit-container">
      <form className="edit-form" onSubmit={handleSubmit}>
        <h2>Edit Product</h2>

        <label>Product Name</label>
        <input type="text" name="productName" placeholder="Enter product name"
          defaultValue={product.productName || ''} required />

        <label>Product Image URL</label>
        <input type="url" name="productImage" placeholder="Enter image URL"
          defaultValue={product.productImage || ''} required />

        <label>Product Price</label>
        <input type="number" name="productPrice" placeholder="Enter price"
          defaultValue={product.productPrice || ''} required />

        <button type="submit">Edit Product</button>
      </form>
    </div>
  );
};

export default EditUpload;
