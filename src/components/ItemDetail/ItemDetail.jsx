import { useState } from 'react'
import { Link } from 'react-router-dom'
import ItemCount from '../ItemCount/ItemCount'
import { useCart } from '../../hooks/useCart'
import { formatPrice } from '../../utils/formatPrice'
import { getCategoryName } from '../../data/categories'
import './ItemDetail.css'

const ItemDetail = ({ id, title, description, price, image, category, stock, origin, weight }) => {
  const { addItem, getItemQuantity } = useCart()
  const [quantityAdded, setQuantityAdded] = useState(0)

  // Stock disponible descontando lo que ya está en el carrito
  const availableStock = stock - getItemQuantity(id)

  const handleOnAdd = (quantity) => {
    addItem({ id, title, price, image, stock }, quantity)
    setQuantityAdded(quantity)
  }

  return (
    <article className="item-detail">
      <div className="item-detail__media">
        <img src={image} alt={title} className="item-detail__image" />
      </div>

      <div className="item-detail__info">
        <Link to={`/category/${category}`} className="item-detail__category">
          {getCategoryName(category)}
        </Link>
        <h1 className="item-detail__title">{title}</h1>
        <p className="item-detail__price">{formatPrice(price)}</p>
        <p className="item-detail__description">{description}</p>

        {(origin || weight) && (
          <dl className="item-detail__specs">
            {origin && (
              <div>
                <dt>Origen</dt>
                <dd>{origin}</dd>
              </div>
            )}
            {weight && (
              <div>
                <dt>Presentación</dt>
                <dd>{weight}</dd>
              </div>
            )}
            <div>
              <dt>Stock</dt>
              <dd>{stock > 0 ? `${stock} unidades` : 'Agotado'}</dd>
            </div>
          </dl>
        )}

        <div className="item-detail__actions">
          {quantityAdded > 0 ? (
            <div className="item-detail__added">
              <p>
                ✓ Agregaste {quantityAdded} {quantityAdded === 1 ? 'unidad' : 'unidades'} al carrito.
              </p>
              <div className="item-detail__added-links">
                <Link to="/cart" className="button">
                  Terminar compra
                </Link>
                <Link to="/" className="button button--ghost">
                  Seguir comprando
                </Link>
              </div>
            </div>
          ) : stock === 0 ? (
            <p className="item-detail__no-stock">Producto sin stock</p>
          ) : availableStock <= 0 ? (
            <div className="item-detail__added">
              <p>Ya tenés en el carrito todo el stock disponible de este producto.</p>
              <Link to="/cart" className="button">
                Ver carrito
              </Link>
            </div>
          ) : (
            <ItemCount stock={availableStock} initial={1} onAdd={handleOnAdd} />
          )}
        </div>
      </div>
    </article>
  )
}

export default ItemDetail
