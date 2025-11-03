import myData from '../data/data.json';
import './Popup.css';

// ...existing code...

export default Popup;
function Popup({ productId, visible, onClose }) {
    if (!visible || !productId) return null;
    const product = myData.find((item) => item.id === productId);
    if (!product) return null;

    return (
        <>
            {/* Overlay with close button */}
            <div
                className="popup-overlay"
                onClick={onClose}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100vw',
                    height: '100vh',
                    background: 'rgba(0,0,0,0.3)',
                    zIndex: 2,
                }}
            >
               
            </div>
            <div id="Popup">
                <button
                    onClick={onClose}
                    style={{ position: 'absolute', top: 5, right: 10, background: 'white', border: 'none', fontSize: '3vw', cursor: 'pointer', zIndex: 10,color: 'black', padding: 10, aspectRatio: 1/1}}
                    // aria-label="Close popup"
                >
                    X
                </button>
                <img src={product.imagesrc} alt={product.title} /> {/* Popup image */}
                <h2>{product.title}</h2> {/* Popup title */}

                <div>
                    {/* Popup availability */}
                    {product.availability === "Tilgjengelig" ? <p style={{ color: '#6DDC76' }}>{product.availability}</p> : <p style={{ color: '#F34C4C' }}>{product.availability}</p>}
                    <p>{product.price}</p> {/* Popup price */}
                </div>

                <p>{product.content}</p> {/* Popup content */}
            </div>
        </>
    );
}