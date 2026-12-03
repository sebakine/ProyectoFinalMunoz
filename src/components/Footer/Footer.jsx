import './Footer.css'

const CURRENT_YEAR = new Date().getFullYear()

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <p className="footer__brand">Grano &amp; Tueste</p>
        <p>Proyecto Final React · Muñoz · {CURRENT_YEAR}</p>
      </div>
    </footer>
  )
}

export default Footer
