
import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './FetchProduct.css';

const FetchProduct = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:7010/getproduct")
            .then(res => setProducts(res.data))
            .catch(err => console.log(err));
    }, []);

    const DeleteItems = (id) => {
        axios.delete(`http://localhost:7010/delone/${id}`)
            .then(() => {
                alert("Deleted Successfully");
                setProducts(prev => prev.filter(item => item._id !== id));
            })
            .catch(err => console.log(err));
    };

    return (
        <div className="fetch-product-container">
            <h2>Product Details</h2>
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Image</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map(product => (
                        <tr key={product._id}>
                            <td>{product.productName}</td>
                            <td className="price">${product.productPrice}</td>
                            <td>
                                <img src={product.productImage} alt={product.productName} />
                            </td>
                            <td>
                                <Link to={`/edit/${product._id}`}>
                                    <button className="edit">Edit</button>
                                </Link>
                                <br /><br />
                                <button className="delete" onClick={() => DeleteItems(product._id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default FetchProduct;
