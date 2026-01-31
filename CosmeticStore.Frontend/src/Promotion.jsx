import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Promotion() {
  const [promotions, setPromotions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPromotions();
  }, []);

  const fetchPromotions = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/promotion');
      setPromotions(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch promotions');
      setLoading(false);
    }
  };

  if (loading) return <div className="promo-selection-container"><h1>Đang tải...</h1></div>;
  if (error) return <div className="promo-selection-container"><h1>{error}</h1></div>;

  return (
    <div className="promo-selection-container">
      <h1>KHUYẾN MÃI CỦA CỬA HÀNG</h1>
      <div className="promo-grid">
        {promotions.map((promo) => (
          <div key={promo.id} className="promo-card">
            <img src={promo.imageUrl || '/placeholder.jpg'} alt={promo.name} />
            <p>{promo.name}</p>
            <p>{promo.description}</p>
            <p>Discount: {promo.discountPercent}%</p>
            <button>Chọn giảm giá</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Promotion;
