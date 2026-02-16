import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Layout from '../../components/Layout';
import axios from 'axios';

const ProductPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [formData, setFormData] = useState({
    customerName: '',
    customerPhone: '',
    productId: id,
    size: ''
  });
  const [paymentScreenshot, setPaymentScreenshot] = useState(null);
  const [loading, setLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    if (id) {
      fetchProduct();
      setFormData(prev => ({ ...prev, productId: id }));
    }
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await axios.get(`http://localhost:4000/api/products/${id}`);
      setProduct(response.data);
    } catch (error) {
      console.error('Error fetching product:', error);
    }
  };

  const handleSizeSelect = (size) => {
    setSelectedSize(size);
    setFormData(prev => ({ ...prev, size }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setPaymentScreenshot(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append('customerName', formData.customerName);
      formDataToSend.append('customerPhone', formData.customerPhone);
      formDataToSend.append('productId', formData.productId);
      formDataToSend.append('size', formData.size);
      
      if (paymentScreenshot) {
        formDataToSend.append('paymentScreenshot', paymentScreenshot);
      }

      const response = await axios.post('http://localhost:4000/api/orders', formDataToSend, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      setOrderPlaced(true);
      setLoading(false);
    } catch (error) {
      console.error('Error placing order:', error);
      setLoading(false);
      alert('Error placing order. Please try again.');
    }
  };

  if (!product) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-white">Loading...</p>
        </div>
      </Layout>
    );
  }

  if (orderPlaced) {
    return (
      <Layout>
        <section className="py-20 px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h1 className="luxury-text text-4xl md:text-5xl text-white mb-8">
              ORDER CONFIRMED
            </h1>
            <div className="bg-kora-gray p-8 rounded-lg mb-8">
              <p className="text-gray-300 elegant-text mb-4">
                Thank you for your order, <span className="text-white font-bold">{formData.customerName}</span>
              </p>
              <p className="text-gray-300 elegant-text mb-2">
                Product: <span className="text-white">{product.name}</span>
              </p>
              <p className="text-gray-300 elegant-text mb-2">
                Size: <span className="text-white">{selectedSize}</span>
              </p>
              <p className="text-gray-300 elegant-text mb-4">
                Total: <span className="text-kora-gold font-bold">KES {product.price.toLocaleString()}</span>
              </p>
              <p className="text-kora-gold elegant-text">
                Delivery in {product.deliveryDays} business days
              </p>
            </div>
            <button 
              onClick={() => router.push('/')}
              className="btn-primary"
            >
              BACK TO HOME
            </button>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout title={`${product.name} - Kora Noir`}>
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <div className="product-image-container bg-kora-gray rounded-lg overflow-hidden mb-8">
                {product.images && product.images.length > 0 ? (
                  <img
                    src={`http://localhost:4000${product.images[0]}`}
                    alt={product.name}
                    className="w-full h-[600px] object-cover"
                  />
                ) : (
                  <div className="w-full h-[600px] bg-kora-gray flex items-center justify-center">
                    <span className="text-gray-500">Product Image</span>
                  </div>
                )}
              </div>
            </div>

            <div>
              <h1 className="luxury-text text-4xl md:text-5xl text-white mb-4">
                {product.name}
              </h1>
              
              <p className="text-kora-gold elegant-text text-2xl mb-6">
                KES {product.price.toLocaleString()}
              </p>
              
              <p className="text-gray-300 elegant-text text-lg mb-8">
                {product.description}
              </p>

              <div className="mb-8">
                <h3 className="luxury-text text-xl text-white mb-4">SELECT SIZE</h3>
                <div className="flex space-x-4">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => handleSizeSelect(size)}
                      className={`size-selector ${selectedSize === size ? 'selected' : ''}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <input
                    type="text"
                    name="customerName"
                    value={formData.customerName}
                    onChange={handleInputChange}
                    placeholder="Your Name"
                    className="input-luxury w-full"
                    required
                  />
                </div>

                <div>
                  <input
                    type="tel"
                    name="customerPhone"
                    value={formData.customerPhone}
                    onChange={handleInputChange}
                    placeholder="Phone Number"
                    className="input-luxury w-full"
                    required
                  />
                </div>

                <div className="bg-kora-gray p-6 rounded-lg">
                  <h3 className="luxury-text text-lg text-white mb-4">MPESA PAYMENT INSTRUCTIONS</h3>
                  <ol className="text-gray-300 elegant-text space-y-2 mb-4">
                    <li>1. Go to M-PESA menu on your phone</li>
                    <li>2. Select Lipa na M-PESA</li>
                    <li>3. Select Pay Bill</li>
                    <li>4. Enter business number: <span className="text-kora-gold font-bold">123456</span></li>
                    <li>5. Enter account number: <span className="text-kora-gold font-bold">KORANOIR</span></li>
                    <li>6. Enter amount: <span className="text-kora-gold font-bold">KES {product.price.toLocaleString()}</span></li>
                    <li>7. Enter your M-PESA PIN and confirm</li>
                  </ol>
                  
                  <div className="mb-4">
                    <label className="block text-white elegant-text text-sm mb-2">
                      Upload Payment Confirmation Screenshot
                    </label>
                    <input
                      type="file"
                      onChange={handleFileChange}
                      accept="image/*"
                      className="w-full text-gray-300 elegant-text text-sm"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading || !selectedSize || !formData.customerName || !formData.customerPhone || !paymentScreenshot}
                  className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'PROCESSING...' : 'ORDER NOW'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ProductPage;
