import './Loader.css'

const Loader = ({ text = 'Cargando...' }) => {
  return (
    <div className="loader" role="status">
      <span className="loader__cup" aria-hidden="true">
        <span className="loader__steam" />
        <span className="loader__steam" />
        <span className="loader__steam" />
      </span>
      <p className="loader__text">{text}</p>
    </div>
  )
}

export default Loader
