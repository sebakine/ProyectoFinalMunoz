import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import ItemDetail from '../ItemDetail/ItemDetail'
import Loader from '../Loader/Loader'
import Message from '../Message/Message'
import { getProductById } from '../../services/firestore'

const ItemDetailContainer = () => {
  const { itemId } = useParams()
  // Guardamos a qué id pertenece el resultado: si no coincide con el actual, está cargando
  const [result, setResult] = useState({ key: null, product: null, error: null })

  useEffect(() => {
    let ignore = false

    getProductById(itemId)
      .then((data) => {
        if (!ignore) setResult({ key: itemId, product: data, error: null })
      })
      .catch((err) => {
        if (!ignore) setResult({ key: itemId, product: null, error: err.message })
      })

    return () => {
      ignore = true
    }
  }, [itemId])

  const loading = result.key !== itemId
  const { product, error } = result

  if (loading) return <Loader text="Cargando producto..." />

  if (error) return <Message type="error" title="No pudimos cargar el producto" text={error} linkTo="/" linkText="Volver al catálogo" />

  if (!product) {
    return (
      <Message
        title="Producto no encontrado"
        text="El producto que buscás no existe o fue eliminado."
        linkTo="/"
        linkText="Volver al catálogo"
      />
    )
  }

  return <ItemDetail {...product} />
}

export default ItemDetailContainer
