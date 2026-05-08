import { Link } from 'react-router-dom'
import './index.css'
const Header = () => {
  return (
    <header className="header">
        <h1>Book Store</h1>
        <nav>
            <ul className="nav-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/booklist">Book List</Link></li>
                <li><Link to="/bookDetails">BookDetails</Link></li>
                <li><Link to="/cart">Cart</Link></li>
                <li><Link to="/checklist">Check List</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/contact">Contact</Link></li>
                <li><Link to="/login">Login</Link></li>
            </ul>
        </nav>
    </header>
  )
}
export default Header