import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./ProductDetail.css";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then((data) => setProduct(data))
      .catch((err) => console.error(err));
  }, [id]);

  const increment = () => {
    if (quantity < product.stock) {
      setQuantity((prev) => prev + 1);
    }
  };

  const decrement = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  if (!product)
    return (
      <p style={{ textAlign: "center", marginTop: 50 }}>
        Loading...
      </p>
    );

  return (
    <div className="product-detail-page">
      
      {/* ✅ FIX: correct back route */}
      <div className="breadcrumb">
        <Link to="/categories">Products</Link> / {product.title}
      </div>

      <div className="product-main">
        <div className="product-image">
          <img src={product.thumbnail} alt={product.title} />
        </div>

        <div className="product-info">
          <h1>{product.title}</h1>

          <p className="brand-category">
            <span><strong>Brand:</strong> {product.brand}</span>
            <span><strong>Category:</strong> {product.category}</span>
          </p>

          <div className="rating-stock">
            <span className="rating">⭐ {product.rating.toFixed(2)}</span>
            <span className="stock">{product.stock} in stock</span>
          </div>

          <h2 className="price">${product.price}</h2>

          <div className="description">
            <h3>Description</h3>
            <p>{product.description}</p>
          </div>

          <div className="quantity-selector">
            <label>Quantity</label>
            <button onClick={decrement} disabled={quantity <= 1}>−</button>
            <span>{quantity}</span>
            <button onClick={increment} disabled={quantity >= product.stock}>+</button>
          </div>

          <button className="add-to-cart">
            🛒 Add to Cart ({quantity})
          </button>

          <button className="add-to-wishlist">
            ❤️ Add to Wishlist
          </button>

          {/* ✅ FIX: correct back link */}
          <Link to="/categories" className="back-link">
            ← Back to Shopping
          </Link>
        </div>
      </div>

      <div className="why-shop">
        <div className="why-item">
          🚚
          <h4>Fast Shipping</h4>
          <p>Quick and reliable delivery</p>
        </div>
        <div className="why-item">
          ✅
          <h4>Quality Assured</h4>
          <p>Premium products only</p>
        </div>
        <div className="why-item">
          💰
          <h4>Best Prices</h4>
          <p>Competitive pricing guaranteed</p>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;