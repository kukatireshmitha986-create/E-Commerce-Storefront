
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ShoppingCart, Star, ArrowLeft } from "lucide-react";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `https://fakestoreapi.com/products/${id}`
        );

        if (!response.ok) {
          throw new Error("Product not found");
        }

        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError("Unable to load product details. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <p className="status-message">Loading product details...</p>;
  }

  if (error || !product) {
    return (
      <div className="status-message">
        <p>{error || "Product not found."}</p>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

  return (
    <main className="details-page">
      <Link to="/" className="back-link">
        <ArrowLeft size={18} /> Back to Products
      </Link>

      <section className="details-container">
        <div className="details-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="details-info">
          <p className="product-category">{product.category}</p>

          <h1>{product.title}</h1>

          <div className="rating">
            <Star size={17} fill="currentColor" />
            <span>{product.rating?.rate ?? "N/A"}</span>
            <span className="rating-count">
              ({product.rating?.count ?? 0} reviews)
            </span>
          </div>

          <h2 className="details-price">
            ${product.price.toFixed(2)}
          </h2>

          <h3>Description</h3>
          <p className="details-description">
            {product.description}
          </p>

          <button
            className="details-add-button"
            onClick={() => addToCart(product)}
          >
            <ShoppingCart size={20} />
            Add to Cart
          </button>
        </div>
      </section>
    </main>
  );
}

export default ProductDetails;
