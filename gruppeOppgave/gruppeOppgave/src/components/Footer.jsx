import './Footer.css';
import Insta from './img/insta.png';
import Facebook from './img/faceBook.png';
import Twitter from './img/twitter.png';

export default function Footer() {
  return (
    <div className="footer-container">
      <div className="footer-content">
        <div className="footer-section">
          <h2>Om oss</h2>
          <button>Om oss</button>
          <button>Kontakt oss</button>
          <button>abonner</button>
        </div>
        
        <div className="footer-section">
          <h2>Personvern</h2>
          <button>personvern</button>
          <button>cookies</button>
          <button>ofte stilte spørsmål</button>
        </div>

        <div className="footer-section">
          <h2>Få hjelp</h2>
          <button>hjelp</button>
          <button>support</button>
          <button>betaling</button>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="media">
          <a href="https://www.instagram.com/" target="_blank">
            <img src={Insta} alt="instagram" />
          </a>
          <a href="https://www.facebook.com/" target="_blank">
            <img src={Facebook} alt="Facebook" />
          </a>
          <a href="https://x.com/" target="_blank">
            <img src={Twitter} alt="Twitter" />
          </a>
        </div>
        <p>Copyright ©2025 dreamIt</p>
      </div>
    </div>
  );
}