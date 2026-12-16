import { Link, useLocation } from 'react-router-dom'

function NotFound() {
  const location = useLocation()

  return (
    <div className="bloc">
      <h1>404</h1>
      <p>La page <strong>{location.pathname}</strong> est introuvable.</p>
      <Link to="/">Retour à l'accueil</Link>
    </div>
  )
}

export default NotFound
