import React, { useEffect, useState } from "react";
import "./Products.css";

const Products = () => {
  const [prod, setProd] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch("https://api.freeapi.app/api/v1/public/randomproducts")
      .then((res) => res.json())
      .then((data) => {
        setProd(data.data.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="loading">Loading amazing products...</div>;
  }

  return (
    <div className="products-container">
      <h2 className="page-title">Discover Our Products</h2>
      <div className="products-grid">
        {prod.map((item, index) => (
          <div className="product-card" key={index}>
            <div className="image-container">
              <img
                src={item.thumbnail}
                alt={item.title}
                className="product-image"
              />
            </div>

            <div className="product-info">
              <div className="product-header">
                <span className="brand-badge">{item.brand || "Generic"}</span>
                <span className="category-badge">{item.category}</span>
              </div>

              <h2 className="product-title">{item.title}</h2>
              <p className="product-desc">{item.description}</p>

              <div className="product-meta">
                <div className="rating">⭐ {item.rating}</div>
                <div className="stock">
                  {item.stock > 0 ? `Stock: ${item.stock}` : "Out of Stock"}
                </div>
              </div>

              <div className="product-footer">
                <span className="price">${item.price}</span>
                <button className="add-to-cart">Add to Cart</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
