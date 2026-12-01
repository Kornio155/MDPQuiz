import pytania from './pytania.json'
import './App.css'
import {useState} from "react";
import Nauka from "./components/nauka.jsx";
import ZmianaTrybu from "./components/zmianaTrybu.jsx";
import Egzamin from "./components/egzamin.jsx";
import GuzikiPytan from "./components/guzikiPytan.jsx";


function App() {
    const [indeks, setIndeks] = useState(0)
    const [wybranaOdpowiedz, setWybranaOdpowiedz] = useState('')
    const aktualnePytanie = pytania[indeks]
    const [poprawne, setPoprawne] = useState(0)
    const [niepoprawne, setNiepoprawne] = useState(0)
    const [czySprawdzono, setCzySprawdzono] = useState(0)
    const [kolor, setKolor] = useState('black')
    const [blednaOdpowiedz, setBlednaOdpowiedz] = useState([])
    const [tryb, setTryb] = useState('nauka')

    const [wylosowanePytania] = useState(() => {
        return [...pytania]
            .sort(() => Math.random() - 0.5)
            .slice(0, 3);
    });

    const nastepnePytanie = () => {
        if(indeks < pytania.length - 1) {
            setIndeks(indeks + 1)

            setWybranaOdpowiedz('')
            setCzySprawdzono(false)
            setKolor('black')
        }
    }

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
            <Nauka indeks={indeks} liczbaPytan={pytania.length}
                                   aktualnePytanie={aktualnePytanie}
                                   kolor={kolor}
                                   wybranaOdpowiedz={wybranaOdpowiedz}
                                   setWybranaOdpowiedz={setWybranaOdpowiedz}
                                   sprawdzOdpowiedz={sprawdzOdpowiedz}
                                   czySprawdzono={czySprawdzono}
                                   nastepnePytanie={nastepnePytanie}
                                   poprawne={poprawne}
                                   niepoprawne={niepoprawne}
        /> :
            <Egzamin pytania={pytania} wylosowanePytania={wylosowanePytania}/>}
        <ZmianaTrybu setTryb={setTryb} tryb={tryb} />
    </>
  )
}

export default App
