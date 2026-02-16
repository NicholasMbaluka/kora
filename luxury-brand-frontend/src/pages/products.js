import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import Link from 'next/link';
import axios from 'axios';

const ProductsPage = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get('http://localhost:4000/api/products');
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  return (
    <Layout title="Products - Kora Noir">
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="luxury-text text-5xl md:text-6xl text-center text-white mb-16">
            COLLECTION
          </h1>
          
          {products.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-400 elegant-text text-xl">
                No products available at the moment.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {products.map((product) => (
                <div key={product._id} className="card-hover group">
                  <div className="product-image-container bg-kora-gray rounded-lg overflow-hidden mb-6">
                    {product.images && product.images.length > 0 ? (
                      <img
                        src={`http://localhost:4000${product.images[0]}`}
                        alt={product.name}
                        className="w-full h-96 object-cover"
                      />
                    ) : (
                      <div className="w-full h-96 bg-kora-gray flex items-center justify-center">
                        <span className="text-gray-500">Product Image</span>
                      </div>
                    )}
                  </div>
                  
                  <h3 className="luxury-text text-2xl text-white mb-2">
                    {product.name}
                  </h3>
                  <p className="text-kora-gold elegant-text text-lg mb-4">
                    KES {product.price.toLocaleString()}
                  </p>
                  <p className="text-gray-400 elegant-text text-sm mb-6">
                    {product.description}
                  </p>
                  <Link href={`/product/${product._id}`} className="btn-primary inline-block">
                    ORDER NOW
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default ProductsPage;
