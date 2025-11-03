
import { useState } from 'react'
import './Article.css'
import './Popup.css'
import Popup from './Popup'
import productsData from '../data/data.json'

  
  const handleOpenPopup = () => {
    setIsPopupVisible(true);
  };

 
  const handleClosePopup = () => {
    setIsPopupVisible(false);
  };

function ProductCard({ imageUrl, title, price, availability, onOpenPopup, id }) {
  // Determine color based on availability value from data.json
  let bgColor = '#F34C4C'; // default: unavailable background
  if (
    availability.toLowerCase() === 'tilgjengelig' ||
    availability.toLowerCase() === 'in stock'
  ) {
    bgColor = '#6DDC76'; // available background
  }
  return (
    <div className="product-card" onClick={() => onOpenPopup(id)} style={{ cursor: 'pointer' }}>
      <div className="product-image-wrapper">
        <img className="product-image" src={imageUrl} alt={title} />
        <span
          className="availability-badge"
          style={{ background: bgColor, fontWeight: 'bold', padding: '2px 8px', borderRadius: '8px' }}
        >
          {availability}
        </span>
      </div>
      <div className="product-info">
        <h3 className="product-title pill-bar">{title}</h3>
        <p className="product-price pill-bar">{price}</p>
        <p className="product-availability sr-only">{availability}</p>
      </div>
    </div>
  )
}

function ProductGrid({ products, onOpenPopup }) {
  return (
    <div className="product-grid">
      {products.map((p) => (
        <ProductCard
          key={p.id}
          id={p.id}
          imageUrl={p.imageUrl}
          title={p.title}
          price={p.price}
          availability={p.availability}
          onOpenPopup={onOpenPopup}
        />
      ))}
    </div>
  )
}

function Article({ onOpenPopup }) {
  const [products] = useState(productsData)

  return (
    <>
      <div className="hero-banner">
        <h1 className="hero-title">lorem ipsum</h1>
      </div>
      <ProductGrid products={products} onOpenPopup={onOpenPopup} />
    </>
  )
}

export default Article