import { Link } from 'react-router-dom'
import { useCart } from '../../hooks/useCart'
import './CartWidget.css'

const CartWidget = () => {
  const { totalQuantity } = useCart()

  return (
    <Link to="/cart" className="cart-widget" aria-label={`Carrito: ${totalQuantity} unidades`}>
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6.2" />
        <circle cx="10" cy="20" r="1.3" />
        <circle cx="17" cy="20" r="1.3" />
      </svg>
      <span className={totalQuantity > 0 ? 'cart-widget__badge' : 'cart-widget__badge cart-widget__badge--empty'}>
        {totalQuantity}
      </span>
    </Link>
  )
}

export default CartWidget
