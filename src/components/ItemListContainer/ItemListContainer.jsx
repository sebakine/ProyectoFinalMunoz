import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import ItemList from '../ItemList/ItemList'
import Loader from '../Loader/Loader'
import Message from '../Message/Message'
import { getProducts } from '../../services/firestore'
import { getCategoryName } from '../../data/categories'
import './ItemListContainer.css'

const ItemListContainer = ({ greeting }) => {
  const { categoryId } = useParams()
  const requestKey = categoryId ?? 'all'
  // Guardamos a qué consulta pertenece el resultado: si no coincide con la actual, está cargando
  const [result, setResult] = useState({ key: null, products: [], error: null })

  useEffect(() => {
    let ignore = false

    getProducts(categoryId)
      .then((data) => {
        if (!ignore) setResult({ key: requestKey, products: data, error: null })
      })
      .catch((err) => {
        if (!ignore) setResult({ key: requestKey, products: [], error: err.message })
      })

    return () => {
      ignore = true
    }
  }, [categoryId, requestKey])

  const loading = result.key !== requestKey
  const { products, error } = result

  const categoryName = getCategoryName(categoryId)
  const title = categoryId ? categoryName ?? 'Categoría' : 'Nuestro catálogo'

  return (
    <section className="item-list-container">
      <header className="item-list-container__header">
        {greeting && <p className="item-list-container__greeting">{greeting}</p>}
        <h1 className="item-list-container__title">{title}</h1>
      </header>

      {loading && <Loader text="Cargando productos..." />}

      {!loading && error && <Message type="error" title="No pudimos cargar los productos" text={error} />}

      {!loading && !error && products.length === 0 && (
        <Message
          title="No hay productos en esta categoría"
          text="Probá con otra categoría o volvé al catálogo completo."
          linkTo="/"
          linkText="Ver todo el catálogo"
        />
      )}

      {!loading && !error && products.length > 0 && <ItemList products={products} />}
    </section>
  )
}

export default ItemListContainer
