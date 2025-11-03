
import './App.css'
import Footer from './components/Footer'
import Article from './components/Article'
import Header from './components/Header'
import Popup from './components/Popup'
import { useState } from 'react'

function App() {
  const [isPopupVisible, setIsPopupVisible] = useState(false)
  const [selectedProductId, setSelectedProductId] = useState(null)

  const handleOpenPopup = (productId) => {
    setSelectedProductId(productId)
    setIsPopupVisible(true)
  }

  const handleClosePopup = () => {
    setIsPopupVisible(false)
    setSelectedProductId(null)
  }

  return (
    <>
      <Header />
      <Article onOpenPopup={handleOpenPopup} />
      <Footer />
      <Popup
        visible={isPopupVisible}
        productId={selectedProductId}
        onClose={handleClosePopup}
      />
    </>
  )
}

export default App