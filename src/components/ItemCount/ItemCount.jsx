import { useState } from 'react'
import './ItemCount.css'

const ItemCount = ({ stock, initial = 1, onAdd }) => {
  const [count, setCount] = useState(Math.min(initial, stock))

  const handleDecrement = () => {
    if (count > 1) setCount(count - 1)
  }

  const handleIncrement = () => {
    if (count < stock) setCount(count + 1)
  }

  const handleAdd = () => {
    if (count >= 1 && count <= stock) onAdd(count)
  }

  return (
    <div className="item-count">
      <div className="item-count__controls">
        <button
          type="button"
          className="item-count__button"
          onClick={handleDecrement}
          disabled={count <= 1}
          aria-label="Restar una unidad"
        >
          −
        </button>
        <span className="item-count__value" aria-live="polite">
          {count}
        </span>
        <button
          type="button"
          className="item-count__button"
          onClick={handleIncrement}
          disabled={count >= stock}
          aria-label="Sumar una unidad"
        >
          +
        </button>
      </div>

      <button type="button" className="button" onClick={handleAdd} disabled={stock < 1}>
        Agregar al carrito
      </button>

      {count >= stock && <p className="item-count__hint">Alcanzaste el máximo disponible ({stock}).</p>}
    </div>
  )
}

export default ItemCount
