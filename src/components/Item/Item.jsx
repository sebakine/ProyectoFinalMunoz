import { Link } from 'react-router-dom'
import { formatPrice } from '../../utils/formatPrice'
import { getCategoryName } from '../../data/categories'
import './Item.css'

const Item = ({ id, title, price, image, category, stock }) => {
  const hasStock = stock > 0

  return (
    <article className={hasStock ? 'item' : 'item item--no-stock'}>
      <Link to={`/item/${id}`} className="item__image-link">
        <img src={image} alt={title} className="item__image" loading="lazy" />
        {!hasStock && <span className="item__tag">Sin stock</span>}
      </Link>
      <div className="item__body">
        <span className="item__category">{getCategoryName(category)}</span>
        <h3 className="item__title">{title}</h3>
        <div className="item__footer">
          <span className="item__price">{formatPrice(price)}</span>
          <Link to={`/item/${id}`} className="button button--small">
            Ver detalle
          </Link>
        </div>
      </div>
    </article>
  )
}

export default Item
