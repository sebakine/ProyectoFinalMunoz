import { useState } from 'react'
import { CartContext } from './CartContext'

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([])

  const isInCart = (itemId) => cart.some((item) => item.id === itemId)

  const getItemQuantity = (itemId) => cart.find((item) => item.id === itemId)?.quantity ?? 0

  // Agrega un producto; si ya está, suma la cantidad sin superar el stock
  const addItem = (product, quantity) => {
    setCart((prevCart) => {
      if (prevCart.some((item) => item.id === product.id)) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + quantity, product.stock) }
            : item
        )
      }
      const { id, title, price, image, stock } = product
      return [...prevCart, { id, title, price, image, stock, quantity }]
    })
  }

  const removeItem = (itemId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== itemId))
  }

  const clearCart = () => setCart([])

  const totalQuantity = cart.reduce((acc, item) => acc + item.quantity, 0)
  const totalPrice = cart.reduce((acc, item) => acc + item.quantity * item.price, 0)

  return (
    <CartContext.Provider
      value={{
        cart,
        addItem,
        removeItem,
        clearCart,
        isInCart,
        getItemQuantity,
        totalQuantity,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
