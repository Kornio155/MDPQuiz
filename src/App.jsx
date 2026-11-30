import pytania from './pytania.json'
import './App.css'
import {useState} from "react";

function App() {
    const [indeks, setIndeks] = useState(0)
    const [wybranaOdpowiedz, setWybranaOdpowiedz] = useState('')
    const aktualnePytanie = pytania[indeks]

    const nastepnePytanie = () => {
        if(indeks < pytania.length - 1) {
            setIndeks(indeks + 1)
        }
    }
  return (
    <>
      <div>
          <p>Pytanie {indeks + 1} z {pytania.length}</p>
          <h2>{aktualnePytanie.question}</h2>

          <button onClick={nastepnePytanie} disabled={indeks===pytania.length - 1}>Przejdz do kolejnego pytania</button>
      </div>
    </>
  )
}

export default App
