import { Link, NavLink } from 'react-router-dom'
import CartWidget from '../CartWidget/CartWidget'
import { categories } from '../../data/categories'
import './NavBar.css'

const NavBar = () => {
  const getLinkClass = ({ isActive }) => (isActive ? 'navbar__link navbar__link--active' : 'navbar__link')

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Link to="/" className="navbar__brand">
          <span className="navbar__logo" aria-hidden="true">●</span>
          Grano <em>&amp;</em> Tueste
        </Link>

        <nav className="navbar__nav" aria-label="Categorías">
          <NavLink to="/" end className={getLinkClass}>
            Todo
          </NavLink>
          {categories.map((category) => (
            <NavLink key={category.id} to={`/category/${category.id}`} className={getLinkClass}>
              {category.name}
            </NavLink>
          ))}
        </nav>

        <CartWidget />
      </div>
    </header>
  )
}

export default NavBar
