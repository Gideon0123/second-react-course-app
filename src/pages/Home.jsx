import ProductCard from '../components/ProductCard';
import { getProducts } from '../data/products'; // Import your API function to fetch products

export default function Home() {
    const products = getProducts(); // Assuming you have a function to fetch products

  return (
    <div className="page">
      <div className="home-hero">
        <h1 className="home-title">Welcome to GideonShopHub</h1>
        <p className="home-subtitle">Your one-stop shop for all your needs</p>
      </div>
      <div className="container">
        <h2 className="page-title">Featured Products</h2>
        <div className="product-grid">
            {products.map((product) => (
              <ProductCard product={product} />
            ))}
        </div>
      </div>
    </div>
  )
}