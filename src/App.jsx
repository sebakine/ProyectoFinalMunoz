import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { CartProvider } from './context/CartProvider'
import NavBar from './components/NavBar/NavBar'
import ItemListContainer from './components/ItemListContainer/ItemListContainer'
import ItemDetailContainer from './components/ItemDetailContainer/ItemDetailContainer'
import Cart from './components/Cart/Cart'
import CheckoutForm from './components/CheckoutForm/CheckoutForm'
import NotFound from './components/NotFound/NotFound'
import Footer from './components/Footer/Footer'

const App = () => {
  return (
    <BrowserRouter>
      <CartProvider>
        <NavBar />
        <main className="main">
          <Routes>
            <Route path="/" element={<ItemListContainer greeting="Café de especialidad, tostado cada semana" />} />
            <Route path="/category/:categoryId" element={<ItemListContainer />} />
            <Route path="/item/:itemId" element={<ItemDetailContainer />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<CheckoutForm />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </CartProvider>
    </BrowserRouter>
  )
}

export default App
