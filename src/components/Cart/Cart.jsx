import { Link } from 'react-router-dom'
import CartItem from '../CartItem/CartItem'
import Message from '../Message/Message'
import { useCart } from '../../hooks/useCart'
import { formatPrice } from '../../utils/formatPrice'
import './Cart.css'

const Cart = () => {
  const { cart, clearCart, totalQuantity, totalPrice } = useCart()

  if (cart.length === 0) {
    return (
      <Message
        title="Tu carrito está vacío"
        text="Todavía no agregaste productos. Recorré el catálogo y elegí tu próximo café."
        linkTo="/"
        linkText="Ir al catálogo"
      />
    )
  }

  return (
    <section className="cart">
      <h1 className="page-title">Tu carrito</h1>

      <div className="cart__layout">
        <div className="cart__items">
          <div className="cart__head" aria-hidden="true">
            <span>Producto</span>
            <span>Precio</span>
            <span>Cantidad</span>
            <span>Subtotal</span>
            <span />
          </div>
          {cart.map((item) => (
            <CartItem key={item.id} {...item} />
          ))}
          <button type="button" className="button button--ghost cart__clear" onClick={clearCart}>
            Vaciar carrito
          </button>
        </div>

        <aside className="cart__summary">
          <h2 className="cart__summary-title">Resumen</h2>
          <div className="cart__summary-row">
            <span>Unidades</span>
            <span>{totalQuantity}</span>
          </div>
          <div className="cart__summary-row cart__summary-row--total">
            <span>Total</span>
            <span>{formatPrice(totalPrice)}</span>
          </div>
          <Link to="/checkout" className="button button--block">
            Finalizar compra
          </Link>
          <Link to="/" className="cart__continue">
            Seguir comprando
          </Link>
        </aside>
      </div>
    </section>
  )
}

export default Cart
