// components/Product.jsx
import "./Product.css";

function Product({ title, price, image, color }) {
  return (
    <div className="product-card">
      <div className="card-header" style={{ background: color }}>
        {title.toUpperCase()}
      </div>

      <div className="image-box">
        <img src={image} alt={title} />
      </div>

      <div className="content">
        <div className="price">${price}</div>

        <div className="dots">
          <span style={{ background: color }} />
          <span />
          <span />
        </div>

        <button>ADD TO CART</button>
      </div>
    </div>
  );
}

export default Product;