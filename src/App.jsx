import pytania from './pytania.json'
import './App.css'
import {useState} from "react";
import {Nauka} from "./components/nauka.jsx";


function App() {
    const [indeks, setIndeks] = useState(0)
    const [wybranaOdpowiedz, setWybranaOdpowiedz] = useState('')
    const aktualnePytanie = pytania[indeks]
    const [poprawne, setPoprawne] = useState(0)
    const [niepoprawne, setNiepoprawne] = useState(0)
    const [czySprawdzono, setCzySprawdzono] = useState(0)
    const [kolor, setKolor] = useState('black')
    const [blednaOdpowiedz, setBlednaOdpowiedz] = useState([])
    const [tekstGuzika, setTekstGuzika] = useState('Przejdź do kolejnego pytania')

    /*let nauka = [
        {indeks},
        {aktualnePytanie},
        {kolor},
        {wybranaOdpowiedz},
        {setWybranaOdpowiedz},
        {sprawdzOdpowiedz},
        {czySprawdzono},
        {nastepnePytanie},
        {poprawne},
        {niepoprawne}
    ]*/
    const nastepnePytanie = () => {
        if(indeks < pytania.length - 1) {
            setIndeks(indeks + 1)
            setWybranaOdpowiedz('')
            setCzySprawdzono(false)
            setKolor('black')
        }else if(indeks === pytania.length - 1) {
            setTekstGuzika("Zakończ test")
        }else{
            //tu bedzie wywolanie komponentu podsumowanie gdzie bedzie lista pytan ze zlymi odpowiedziami, glownie potrzebne do czesci egzamin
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
               tekstGuzika={tekstGuzika}
        />
    </>
  )
}

export default App
