import { Link } from 'react-router-dom'

function Accueil() {
  return (
    <div>
      <h1>Démo React « Tâches »</h1>
      <p>Bienvenue sur l'application d'initiation à React.</p>

      <div className="grille-cartes">
        <Link to="/compteur" className="carte">
          <h3>Compteur</h3>
          <p>Découvrir useState, les événements et les champs contrôlés.</p>
        </Link>

        <Link to="/horloge" className="carte">
          <h3>Horloge</h3>
          <p>Comprendre useEffect, les dépendances et le nettoyage d'un minuteur.</p>
        </Link>

        <Link to="/taches" className="carte">
          <h3>Liste des tâches</h3>
          <p>Charger des données depuis une API, filtrer et afficher un détail.</p>
        </Link>
      </div>
    </div>
  )
}

export default Accueil
