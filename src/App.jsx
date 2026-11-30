import pytania from './pytania.json'
import './App.css'
import {useState} from "react";

function App() {
    const [indeks, setIndeks] = useState(0)
    const [wybranaOdpowiedz, setWybranaOdpowiedz] = useState('')
    const aktualnePytanie = pytania[indeks]
    const [poprawne, setPoprawne] = useState(0)
    const [niepoprawne, setNiepoprawne] = useState(0)
    const [czySprawdzono, setCzySprawdzono] = useState(0)

    const nastepnePytanie = () => {
        if(indeks < pytania.length - 1) {
            setIndeks(indeks + 1)
            setWybranaOdpowiedz('')
            setCzySprawdzono(false)
        }
    }

    const sprawdzOdpowiedz = () => {
        if(wybranaOdpowiedz === aktualnePytanie.correct_answer){
            setPoprawne(poprawne + 1)
        }else{
            setNiepoprawne(niepoprawne + 1)
        }
        setCzySprawdzono(true)
    }
  return (
    <>
      <div>
          <p>Pytanie {indeks + 1} z {pytania.length}</p>
          <h2>{aktualnePytanie.question}</h2>
          <div>
              {Object.entries(aktualnePytanie.options).map(([klucz, tresc]) => (
                  <label key={klucz} style={{display: 'block', margin: '8px', cursor: 'pointer'}}>
                      <input
                          type="radio"
                          name="quizOdpowiedz"
                          value={klucz}
                          checked={wybranaOdpowiedz === klucz}
                          onChange={(e) => setWybranaOdpowiedz(e.target.value)}
                          />
                      {' '}<strong>{klucz.toUpperCase()}: </strong> {tresc}
                  </label>
              ))}
          </div>
          <button onClick={nastepnePytanie} disabled={!czySprawdzono}>Przejdz do kolejnego pytania</button> <button onClick={sprawdzOdpowiedz} disabled={!wybranaOdpowiedz || czySprawdzono}>Sprawdz odpowiedz</button>
          <br/>Poprawne: {poprawne} Niepoprawne: {niepoprawne}
      </div>
    </>
  )
}

export default App
