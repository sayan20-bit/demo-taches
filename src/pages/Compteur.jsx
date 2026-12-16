import { useState } from 'react'

function Compteur() {
  const [compteur, setCompteur] = useState(0)
  const [prenom, setPrenom] = useState('')

  return (
    <div>
      <h1>Compteur</h1>

      <div className="bloc">
        <p className="grand-chiffre">{compteur}</p>

        <div className="boutons">
          <button onClick={() => setCompteur(compteur - 1)}>−1</button>
          <button onClick={() => setCompteur(compteur + 1)}>+1</button>
          <button onClick={() => setCompteur(compteur + 10)}>+10</button>
          <button onClick={() => setCompteur(0)}>Remettre à 0</button>
        </div>

        {compteur < 0 && (
          <p className="message-erreur">Le compteur est négatif !</p>
        )}
      </div>

      <div className="bloc">
        <label htmlFor="prenom">Votre prénom : </label>
        <input
          id="prenom"
          type="text"
          value={prenom}
          onChange={(e) => setPrenom(e.target.value)}
          placeholder="Entrez votre prénom"
        />

        <p>
          Bonjour {prenom.trim() !== '' ? prenom : 'inconnu'} ({prenom.length} caractères)
        </p>
      </div>
    </div>
  )
}

export default Compteur
