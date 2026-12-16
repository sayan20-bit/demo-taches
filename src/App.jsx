import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Accueil from './pages/Accueil'
import Compteur from './pages/Compteur'
import Horloge from './pages/Horloge'
import Taches from './pages/Taches'
import TacheDetail from './pages/TacheDetail'
import NotFound from './pages/NotFound'

function App() {
  return (
    <div className="container">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/compteur" element={<Compteur />} />
          <Route path="/horloge" element={<Horloge />} />
          <Route path="/taches" element={<Taches />} />
          <Route path="/taches/:id" element={<TacheDetail />} />
          <Route path="/404" element={<NotFound />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
