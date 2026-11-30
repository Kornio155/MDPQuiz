import pytania from './pytania.json'
import './App.css'
import {useState} from "react";

function App() {
    const [indeks, setIndeks] = useState(0)
    const [wybranaOdpowiedz, setWybranaOdpowiedz] = useState('')
    const aktualnePytanie = pytania[indeks]
    const [poprawne, setPoprawne] = useState(0)


    const nastepnePytanie = () => {
        if(wybranaOdpowiedz === aktualnePytanie.correct_answer){
            setPoprawne(poprawne + 1)
        }

        if(indeks < pytania.length - 1) {
            setIndeks(indeks + 1)
        }
        console.log(poprawne)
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
          <button onClick={nastepnePytanie} disabled={indeks===pytania.length - 1}>Przejdz do kolejnego pytania</button>
      </div>
    </>
  )
}

export default App
