import pytania from './pytania.json'
import './App.css'
import {useState} from "react";
import Nauka from "./components/nauka.jsx";
import ZmianaTrybu from "./components/zmianaTrybu.jsx";
import Egzamin from "./components/egzamin.jsx";


function App() {
    const [indeks, setIndeks] = useState(0)
    const [wybranaOdpowiedz, setWybranaOdpowiedz] = useState('')
    const aktualnePytanie = pytania[indeks]
    const [poprawne, setPoprawne] = useState(0)
    const [niepoprawne, setNiepoprawne] = useState(0)
    const [czySprawdzono, setCzySprawdzono] = useState(false)
    const [kolor, setKolor] = useState({})
    const [blednaOdpowiedz, setBlednaOdpowiedz] = useState([])
    const [tryb, setTryb] = useState('nauka')

    const [wylosowanePytania] = useState(() => {
        return [...pytania]
            .sort(() => Math.random() - 0.5)
            .slice(0, 40);
    });



    const sprawdzOdpowiedz = () => {
        if(wybranaOdpowiedz === aktualnePytanie.correct_answer){
            setPoprawne(poprawne + 1)
        }else{
            setNiepoprawne(niepoprawne + 1)

            setBlednaOdpowiedz((poprzednie) => [
                ...poprzednie, {
                    ...aktualnePytanie,
                    odpowiedzUzytkownika: wybranaOdpowiedz
                }
            ])
        }
        setCzySprawdzono(true)

        const noweKolory = {}
        Object.keys(aktualnePytanie.options).forEach((klucz) =>{
            noweKolory[klucz] = klucz === aktualnePytanie.correct_answer ? 'green' : 'red'
        })
        setKolor(noweKolory)
    }

  return (
    <>
        {tryb === "nauka" ?
            <Nauka liczbaPytan={pytania.length}
                   aktualnePytanie={aktualnePytanie}
                   kolor={kolor}
                   wybranaOdpowiedz={wybranaOdpowiedz}
                   setWybranaOdpowiedz={setWybranaOdpowiedz}
                   sprawdzOdpowiedz={sprawdzOdpowiedz}
                   poprawne={poprawne}
                   niepoprawne={niepoprawne}
                   setCzySprawdzono={setCzySprawdzono}
                   setKolor={setKolor}
                   pytania={pytania}
                   setIndeks={setIndeks}
                   indeks={indeks}
                   czySprawdzono={czySprawdzono}
                   setTryb={setTryb}
                   tryb={tryb}
        /> :
            <Egzamin pytania={pytania} wylosowanePytania={wylosowanePytania} setTryb={setTryb} tryb={tryb} />}
    </>
  )
}

export default App
