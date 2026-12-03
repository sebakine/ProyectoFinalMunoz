import { Link } from 'react-router-dom'
import { useCart } from '../../hooks/useCart'
import { formatPrice } from '../../utils/formatPrice'
import './CartItem.css'

const CartItem = ({ id, title, price, image, quantity }) => {
  const { removeItem } = useCart()

  return (
    <div className="cart-item">
      <Link to={`/item/${id}`} className="cart-item__product">
        <img src={image} alt={title} className="cart-item__image" />
        <span className="cart-item__title">{title}</span>
      </Link>
      <span className="cart-item__cell" data-label="Precio">{formatPrice(price)}</span>
      <span className="cart-item__cell" data-label="Cantidad">{quantity}</span>
      <span className="cart-item__cell cart-item__subtotal" data-label="Subtotal">
        {formatPrice(price * quantity)}
      </span>
      <button
        type="button"
        className="cart-item__remove"
        onClick={() => removeItem(id)}
        aria-label={`Eliminar ${title} del carrito`}
      >
        ✕
      </button>
    </div>
  )
}

export default CartItem
