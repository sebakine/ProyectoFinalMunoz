import Message from '../Message/Message'

const NotFound = () => {
  return (
    <Message
      title="Página no encontrada (404)"
      text="La dirección que ingresaste no existe."
      linkTo="/"
      linkText="Volver al inicio"
    />
  )
}

export default NotFound
