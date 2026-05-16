import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const { products, loading } = useStore();

  return (
    <div>

      {loading ? (
        <h2>Loading products...</h2>
      ) : products.length === 0 ? (
        <div className="empty-state">
          <h2>No products found</h2>
        </div>
      ) : (
        <div className="products-grid">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
