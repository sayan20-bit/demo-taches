import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" end>Accueil</NavLink>
      <NavLink to="/compteur">1. useState</NavLink>
      <NavLink to="/horloge">2. useEffect</NavLink>
      <NavLink to="/taches">3. API + Routes</NavLink>
    </nav>
  )
}

export default Navbar
