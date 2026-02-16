import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import Link from 'next/link';
import axios from 'axios';

const HomePage = () => {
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
    <Layout>
      <section className="hero-gradient min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="hero-title luxury-text text-6xl md:text-8xl text-white mb-6">
            STYLE MEETS AMBITION
          </h1>
          <p className="elegant-text text-xl md:text-2xl text-gray-300 mb-12">
            Introducing Kora Noir
          </p>
          <Link href="/products" className="btn-primary inline-block">
            ORDER NOW
          </Link>
          <p className="text-gray-400 elegant-text text-sm mt-4">
            Delivery in 4 business days
          </p>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="luxury-text text-4xl md:text-5xl text-center text-white mb-16">
            FEATURED COLLECTION
          </h2>
          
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
                <Link href={`/product/${product._id}`} className="btn-secondary inline-block">
                  VIEW DETAILS
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-kora-charcoal">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="luxury-text text-4xl md:text-5xl text-white mb-8">
            PREMIUM QUALITY
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div>
              <h3 className="luxury-text text-2xl text-kora-gold mb-4">
                LUXURY FABRIC
              </h3>
              <p className="text-gray-300 elegant-text">
                Premium materials crafted for comfort and durability
              </p>
            </div>
            <div>
              <h3 className="luxury-text text-2xl text-kora-gold mb-4">
                LIMITED EDITION
              </h3>
              <p className="text-gray-300 elegant-text">
                Exclusive designs with limited availability
              </p>
            </div>
            <div>
              <h3 className="luxury-text text-2xl text-kora-gold mb-4">
                PREMIUM CRAFTSMANSHIP
              </h3>
              <p className="text-gray-300 elegant-text">
                Meticulously designed for the modern elite
              </p>
            </div>
          </div>
          <Link href="/products" className="btn-primary inline-block">
            EXPLORE COLLECTION
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default HomePage;
