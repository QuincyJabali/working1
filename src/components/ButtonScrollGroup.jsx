import React, { useState, useEffect } from 'react';

export const CATEGORIES = ['All', 'Clothing', 'Electronics', 'Power Tools', 'Kitchen', 'Cameras', 'Sports', 'Music', 'Books', 'Gardening', 'Toys', 'Others'];

const ButtonScrollGroup = () => {
  const [products, setProducts] = useState([]);
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 1. Initialize cart state from localStorage (so it persists on refresh)
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // 2. Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
    // Optional: Dispatch a custom event so the Navbar knows the cart updated
    window.dispatchEvent(new Event('cartUpdated'));
  }, [cart]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://quincyj.alwaysdata.net/api/get_items');
        if (!response.ok) throw new Error(`Status: ${response.status}`);
        const data = await response.json();
        setProducts(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // 3. Add to Cart Logic
  const addToCart = (product) => {
    setCart((prevCart) => {
      // Check if item already exists in cart
      const exists = prevCart.find(item => (item.id || item.item_id) === (product.id || product.item_id));
      if (exists) {
        // If it exists, increase quantity
        return prevCart.map(item =>
          (item.id || item.item_id) === (product.id || product.item_id)
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item
        );
      }
      // If new, add with quantity 1
      return [...prevCart, { ...product, quantity: 1 }];
    });

    // Quick feedback (Optional: you could replace this with a nice Toast notification)
    alert(`${product.item_name} added to cart!`);
  };

  const filteredProducts = products.filter(item => {
    const category = (item.item_category || item.category || "").toLowerCase();
    const name = (item.item_name || "").toLowerCase();
    const query = searchQuery.toLowerCase();
    const matchesCategory = activeTab === 'All' || category === activeTab.toLowerCase();
    const matchesSearch = name.includes(query);
    return matchesCategory && matchesSearch;
  });

  if (loading) return <div style={{ padding: '20px' }}>Loading items...</div>;
  if (error) return <div style={{ color: 'red', textAlign: 'center' }}>Error: {error}</div>;

  return (
    <div style={{ padding: '10px' }}>
      {/* Search Bar */}
      <div style={{ marginBottom: '15px' }}>
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ width: '100%', padding: '12px 20px', borderRadius: '25px', border: '1px solid #ddd', outline: 'none' }}
        />
      </div>

      {/* Category Navigation */}
      <div className="scroll-container" style={{ display: 'flex', overflowX: 'auto', gap: '10px', marginBottom: '20px', paddingBottom: '10px' }}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            style={{
              flex: '0 0 auto',
              padding: '8px 20px',
              borderRadius: '25px',
              backgroundColor: activeTab === cat ? '#007bff' : '#fff',
              color: activeTab === cat ? '#fff' : '#555',
              border: '1px solid #ddd',
              cursor: 'pointer'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product Display Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '15px' }}>
        {filteredProducts.map((item) => (
          <div key={item.id || item.item_id} style={{ border: '1px solid #eee', padding: '10px', borderRadius: '12px', display: 'flex', flexDirection: 'column' }}>
            <img
              src={item.image_url || `https://quincyj.alwaysdata.net/static/images/${item.item_image}`}
              alt={item.item_name}
              style={{ width: '100%', height: '140px', objectFit: 'cover', borderRadius: '8px' }}
            />
            <h5 style={{ margin: '10px 0 5px', fontSize: '15px' }}>{item.item_name}</h5>
            <p style={{ fontWeight: 'bold', color: '#28a745', fontSize: '14px' }}>
              KES {item.item_cost || item.cost}
            </p>

            {/* 4. Add to Cart Button */}
            <button
              onClick={() => addToCart(item)}
              style={{
                marginTop: 'auto',
                backgroundColor: '#007bff',
                color: 'white',
                border: 'none',
                padding: '8px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '13px'
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ButtonScrollGroup;