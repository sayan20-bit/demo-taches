import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

function Taches() {
  const [taches, setTaches] = useState([])
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState(null)
  const [filtre, setFiltre] = useState('toutes')

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos?_limit=20')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Erreur HTTP ' + res.status)
        }
        return res.json()
      })
      .then((data) => {
        setTaches(data)
        setChargement(false)
      })
      .catch((err) => {
        setErreur(err.message)
        setChargement(false)
      })
  }, [])

  const tachesFiltrees = taches.filter((t) => {
    if (filtre === 'faites') return t.completed
    if (filtre === 'afaire') return !t.completed
    return true
  })

  if (chargement) return <p>Chargement…</p>
  if (erreur) return <p className="message-erreur">{erreur}</p>

  return (
    <div>
      <h1>Liste des tâches</h1>

      <div className="boutons">
        <button
          className={filtre === 'toutes' ? 'actif' : ''}
          onClick={() => setFiltre('toutes')}
        >
          Toutes
        </button>
        <button
          className={filtre === 'faites' ? 'actif' : ''}
          onClick={() => setFiltre('faites')}
        >
          Faites
        </button>
        <button
          className={filtre === 'afaire' ? 'actif' : ''}
          onClick={() => setFiltre('afaire')}
        >
          À faire
        </button>
      </div>

      <p>{tachesFiltrees.length} tâche(s) affichée(s)</p>

      <ul className="liste-taches">
        {tachesFiltrees.map((tache) => (
          <li key={tache.id}>
            {tache.completed ? '✅' : '⬜'}{' '}
            <Link to={`/taches/${tache.id}`}>{tache.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Taches
