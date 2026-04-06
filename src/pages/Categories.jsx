import React, { useEffect, useState } from "react";
import "./Categories.css";
import { useNavigate } from "react-router-dom";

function Categories() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [category, setCategory] = useState("all");

  
  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        setProducts(data.products);
        setFilteredProducts(data.products);
      })
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  
  const handleCategoryChange = (e) => {
    const selectedCategory = e.target.value;
    setCategory(selectedCategory);

    if (selectedCategory === "all") {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(
        (item) => item.category === selectedCategory
      );
      setFilteredProducts(filtered);
    }
  };

  return (
    <div className="product-page">
      
      <div className="container">
        <div className="header">
          <div>
            <h2>Our Collection</h2>
            <p>Explore products carefully curated for you.</p>
          </div>

          <div className="filter-box">
            <div className="select-wrapper">
              <select value={category} onChange={handleCategoryChange}>
                <option value="all">All</option>
                <option value="beauty">Beauty</option>
                <option value="fragrances">Fragrances</option>
                <option value="furniture">Furniture</option>
                <option value="groceries">Groceries</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      
      <div className="product-container">
        {filteredProducts.map((item) => (
          <div className="product-split-card" key={item.id}>
            
           
            <div className="left">
              {item.discountPercentage && (
                <span className="discount-badge">
                  -{Math.round(item.discountPercentage)}% OFF
                </span>
              )}
              <img src={item.thumbnail} alt={item.title} />
            </div>

          
            <div className="right">
              <div className="top-row">
                <span className="category">{item.category}</span>

                <div className="rating">
                  <span className="star">★</span>
                  <span>{item.rating}</span>
                </div>
              </div>

              <h3>{item.title}</h3>
              <p>{item.description}</p>

              <div className="price-row">
                <div className="price-left">
                  <span className="new-price">${item.price}</span>
                </div>

                
                <button onClick={() => navigate(`/product/${item.id}`)}>
                  View Details →
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}

export default Categories;