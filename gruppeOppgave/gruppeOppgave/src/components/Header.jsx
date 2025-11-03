import { useState, useEffect } from "react";
import "./Header.css";

function Header() {
const [matches, setMatches] = useState(
    window.matchMedia("(min-width: 100vh)").matches
);
const [isOpen, setIsOpen] = useState(false);

useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 100vh)");
    const handler = (e) => setMatches(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
}, []);

return (
    <div>
        {matches && (
            <nav className="header">
                <a href="homepage" className="imglink">
                    <img className="logo" src="https://placehold.co/200x75" alt="logo" />
                </a>
                <div className="navbox">
                    <a className="prodhelp" href="produkter">Produkter</a>
                    <a className="prodhelp" href="hjelp">Få Hjelp</a>
                </div>
                <form className="search-container">
                    <input type="text" className="search-input" placeholder="Search..."/>
                    <button type="submit" className="search-btn">
                        🔍
                    </button>
                </form>
                <a href="innlogging" className="logginn">
                    <img className="profileimage" src="../src/assets/image.png" alt="profile" />
                    <p>Logg inn</p>
                </a>
            </nav>
        )}

        {!matches && (
            <div>
                <nav className="header">
                    <a href="homepage" className="imglink">
                        <img className="logo" src="https://placehold.co/200x75" alt="logo" />
                    </a>
                    <div className="headerdiv">
                        <a href="innlogging" className="logginn"><p>Logg inn</p></a>
                        <div className={`dropdown-toggle ${isOpen ? "open" : ""}`} onClick={() => setIsOpen(!isOpen)}>
                            ☰
                        </div>
                    </div>
                </nav>
                <div className={`dropdown-menu ${isOpen ? "show" : ""}`}>
                    <div className="dropdown-menu-style">
                        <a href="innlogging" className="profileimage">
                            <img className="profileimage" src="../src/assets/image.png" alt="profile" />
                        </a>
                        <div className="dropdown-list">
                            <a className="prodhelp" href="produkter">Produkter</a>
                            <a className="prodhelp" href="hjelp">Få Hjelp</a>
                        </div>
                    </div>
                </div>
                <form className="search-container">
                    <input type="text" className="search-input" placeholder="Search..."/>
                    <button type="submit" className="search-btn">
                        🔍
                    </button>
                </form>
            </div>
        )}
    </div>
);
}

export default Header;