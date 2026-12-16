import { useState, useEffect } from 'react'

function Horloge() {
  const [heure, setHeure] = useState(new Date().toLocaleTimeString('fr-FR'))
  const [clics, setClics] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setHeure(new Date().toLocaleTimeString('fr-FR'))
    }, 1000)

    return () => {
      clearInterval(id)
      console.log('Minuteur arrêté')
    }
  }, [])

  useEffect(() => {
    document.title = `Clics : ${clics}`
  }, [clics])

  return (
    <div>
      <h1>Horloge</h1>

      <div className="bloc">
        <p className="grand-chiffre">{heure}</p>
      </div>

      <div className="bloc">
        <button onClick={() => setClics(clics + 1)}>
          Cliquer ({clics})
        </button>
      </div>
    </div>
  )
}

export default Horloge
