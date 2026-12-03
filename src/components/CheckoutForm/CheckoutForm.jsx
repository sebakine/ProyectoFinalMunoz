import { useState } from 'react'
import { Link } from 'react-router-dom'
import Loader from '../Loader/Loader'
import Message from '../Message/Message'
import { useCart } from '../../hooks/useCart'
import { createOrder } from '../../services/firestore'
import { formatPrice } from '../../utils/formatPrice'
import './CheckoutForm.css'

const initialForm = { name: '', phone: '', email: '', emailConfirm: '' }

const validateForm = (form) => {
  const errors = {}
  if (form.name.trim().length < 3) errors.name = 'Ingresá tu nombre y apellido.'
  if (!/^[0-9+\s-]{8,}$/.test(form.phone.trim())) errors.phone = 'Ingresá un teléfono válido (solo números).'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = 'Ingresá un email válido.'
  if (form.email.trim() !== form.emailConfirm.trim()) errors.emailConfirm = 'Los emails no coinciden.'
  return errors
}

const CheckoutForm = () => {
  const { cart, totalPrice, totalQuantity, clearCart } = useCart()
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [orderId, setOrderId] = useState(null)
  const [orderSummary, setOrderSummary] = useState(null)
  const [submitError, setSubmitError] = useState(null)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prevForm) => ({ ...prevForm, [name]: value }))
    setErrors((prevErrors) => ({ ...prevErrors, [name]: undefined }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const formErrors = validateForm(form)
    setErrors(formErrors)
    if (Object.keys(formErrors).length > 0) return

    setLoading(true)
    setSubmitError(null)

    try {
      const buyer = { name: form.name.trim(), phone: form.phone.trim(), email: form.email.trim() }
      const result = await createOrder({ buyer, items: cart, total: totalPrice })

      if (result.outOfStock.length > 0) {
        const names = result.outOfStock.map((product) => `${product.title} (disponible: ${product.stock})`).join(', ')
        setSubmitError(`No hay stock suficiente de: ${names}. Ajustá tu carrito e intentá de nuevo.`)
        return
      }

      setOrderSummary({ buyer, total: totalPrice, quantity: totalQuantity })
      setOrderId(result.orderId)
      clearCart()
    } catch (err) {
      setSubmitError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <Loader text="Generando tu orden..." />

  if (orderId) {
    return (
      <section className="checkout-success">
        <span className="checkout-success__icon" aria-hidden="true">✓</span>
        <h1 className="page-title">¡Gracias por tu compra, {orderSummary.buyer.name}!</h1>
        <p>Tu orden fue registrada correctamente. Guardá este código para hacer el seguimiento:</p>
        <code className="checkout-success__id">{orderId}</code>
        <p className="checkout-success__detail">
          {orderSummary.quantity} {orderSummary.quantity === 1 ? 'unidad' : 'unidades'} · Total {formatPrice(orderSummary.total)} ·
          Te enviaremos la confirmación a {orderSummary.buyer.email}
        </p>
        <Link to="/" className="button">
          Volver al inicio
        </Link>
      </section>
    )
  }

  if (cart.length === 0) {
    return (
      <Message
        title="No hay productos para comprar"
        text="Agregá productos al carrito antes de finalizar la compra."
        linkTo="/"
        linkText="Ir al catálogo"
      />
    )
  }

  return (
    <section className="checkout">
      <h1 className="page-title">Finalizar compra</h1>

      <div className="checkout__layout">
        <form className="checkout__form" onSubmit={handleSubmit} noValidate>
          <h2 className="checkout__subtitle">Tus datos</h2>

          <label className="field">
            <span className="field__label">Nombre y apellido</span>
            <input name="name" type="text" value={form.name} onChange={handleChange} autoComplete="name" />
            {errors.name && <span className="field__error">{errors.name}</span>}
          </label>

          <label className="field">
            <span className="field__label">Teléfono</span>
            <input name="phone" type="tel" value={form.phone} onChange={handleChange} autoComplete="tel" />
            {errors.phone && <span className="field__error">{errors.phone}</span>}
          </label>

          <label className="field">
            <span className="field__label">Email</span>
            <input name="email" type="email" value={form.email} onChange={handleChange} autoComplete="email" />
            {errors.email && <span className="field__error">{errors.email}</span>}
          </label>

          <label className="field">
            <span className="field__label">Confirmar email</span>
            <input name="emailConfirm" type="email" value={form.emailConfirm} onChange={handleChange} autoComplete="off" />
            {errors.emailConfirm && <span className="field__error">{errors.emailConfirm}</span>}
          </label>

          {submitError && <p className="checkout__error">{submitError}</p>}

          <button type="submit" className="button button--block">
            Confirmar compra
          </button>
        </form>

        <aside className="checkout__summary">
          <h2 className="checkout__subtitle">Tu pedido</h2>
          <ul className="checkout__list">
            {cart.map((item) => (
              <li key={item.id}>
                <span>
                  {item.quantity} × {item.title}
                </span>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="checkout__total">
            <span>Total</span>
            <span>{formatPrice(totalPrice)}</span>
          </div>
          <Link to="/cart" className="checkout__back">
            Editar carrito
          </Link>
        </aside>
      </div>
    </section>
  )
}

export default CheckoutForm
