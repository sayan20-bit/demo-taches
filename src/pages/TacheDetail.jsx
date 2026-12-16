import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'

function TacheDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const numId = Number(id)

  const [tache, setTache] = useState(null)
  const [chargement, setChargement] = useState(true)
  const [introuvable, setIntrouvable] = useState(false)
  const [erreur, setErreur] = useState(null)

  useEffect(() => {
    setChargement(true)
    setIntrouvable(false)
    setErreur(null)

    fetch(`https://jsonplaceholder.typicode.com/todos/${id}`)
      .then((res) => {
        if (res.status === 404) {
          setIntrouvable(true)
          setChargement(false)
          return null
        }
        if (!res.ok) {
          throw new Error('Erreur HTTP ' + res.status)
        }
        return res.json()
      })
      .then((data) => {
        if (data) {
          setTache(data)
          setChargement(false)
        }
      })
      .catch((err) => {
        setErreur(err.message)
        setChargement(false)
      })
  }, [id])

  const allerSuivante = () => {
    if (numId >= 20) {
      navigate('/404')
    } else {
      navigate(`/taches/${numId + 1}`)
    }
  }

  if (chargement) return <p>Chargement…</p>

  if (introuvable) {
    return (
      <div className="bloc">
        <p className="message-erreur">La tâche n°{id} n'existe pas</p>
        <Link to="/taches">Retour à la liste</Link>
      </div>
    )
  }

  if (erreur) return <p className="message-erreur">{erreur}</p>

  return (
    <div>
      <button onClick={() => navigate(-1)}>← Retour</button>

      <div className="bloc">
        <h2>Tâche #{tache.id}</h2>
        <p><strong>Titre :</strong> {tache.title}</p>
        <p><strong>Statut :</strong> {tache.completed ? '✅ Faite' : '⬜ À faire'}</p>
        <p><strong>Utilisateur :</strong> {tache.userId}</p>
      </div>

      <div className="boutons">
        <button
          disabled={numId <= 1}
          onClick={() => navigate(`/taches/${numId - 1}`)}
        >
          Précédente
        </button>
        <button onClick={allerSuivante}>
          Suivante
        </button>
      </div>
    </div>
  )
}

export default TacheDetail
