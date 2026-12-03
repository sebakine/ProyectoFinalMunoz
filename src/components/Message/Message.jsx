import { Link } from 'react-router-dom'
import './Message.css'

// Mensaje genérico para estados vacíos o de error
const Message = ({ title, text, linkTo, linkText, type = 'info' }) => {
  return (
    <div className={`message message--${type}`}>
      <h2 className="message__title">{title}</h2>
      {text && <p className="message__text">{text}</p>}
      {linkTo && (
        <Link to={linkTo} className="button">
          {linkText}
        </Link>
      )}
    </div>
  )
}

export default Message
