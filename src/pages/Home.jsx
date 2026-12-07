
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Star } from "lucide-react";
import { useCart } from "../context/CartContext";

function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { addToCart } = useCart();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");

        const [productResponse, categoryResponse] = await Promise.all([
          fetch("https://fakestoreapi.com/products"),
          fetch("https://fakestoreapi.com/products/categories"),
        ]);

        if (!productResponse.ok || !categoryResponse.ok) {
          throw new Error("Unable to load store data.");
        }

        const productData = await productResponse.json();
        const categoryData = await categoryResponse.json();

        setProducts(productData);
        setCategories(categoryData);
      } catch (err) {
        setError("Could not load products. Please check your internet connection and try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "all" ||
      product.category === selectedCategory;

    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="home-page">
      <section className="hero">
        <div>
          <p className="hero-tag">WELCOME TO SHOPSPHERE</p>
          <h1>Find Your Next Favorite Thing.</h1>
          <p>Discover quality products at amazing prices.</p>
          <a href="#products" className="hero-button">
            Explore Products
          </a>
        </div>
      </section>

      <section className="products-section" id="products">
        <div className="section-heading">
          <div>
            <p className="section-tag">OUR COLLECTION</p>
            <h2>Explore Products</h2>
          </div>
          <span>{filteredProducts.length} Products</span>
        </div>

        <div className="filter-bar">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="all">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        {loading && <p className="status-message">Loading products...</p>}

        {error && (
          <div className="status-message error-message">
            <p>{error}</p>
            <button onClick={() => window.location.reload()}>
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && filteredProducts.length === 0 && (
          <p className="status-message">No products found.</p>
        )}

        <div className="product-grid">
          {!loading &&
            !error &&
            filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <Link
                  to={`/product/${product.id}`}
                  className="product-image"
                >
                  <img src={product.image} alt={product.title} />
                </Link>

                <div className="product-info">
                  <p className="product-category">{product.category}</p>

                  <Link
                    to={`/product/${product.id}`}
                    className="product-title"
                  >
                    {product.title}
                  </Link>

                  <div className="rating">
                    <Star size={15} fill="currentColor" />
                    <span>{product.rating?.rate ?? "N/A"}</span>
                    <span className="rating-count">
                      ({product.rating?.count ?? 0})
                    </span>
                  </div>

                  <div className="product-bottom">
                    <strong>${product.price.toFixed(2)}</strong>
                    <button
                      className="add-button"
                      onClick={() => addToCart(product)}
                      aria-label={`Add ${product.title} to cart`}
                    >
                      <ShoppingCart size={18} />
                      Add
                    </button>
                  </div>
                </div>
              </article>
            ))}
        </div>
      </section>
    </main>
  );
}

export default Home;
