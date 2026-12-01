import GuzikiNauka from "./guzikiNauka.jsx";
import {useState} from "react";

function Nauka({
    liczbaPytan,
    aktualnePytanie,
    kolor,
    wybranaOdpowiedz,
    setWybranaOdpowiedz,
    poprawne,
    niepoprawne,
    sprawdzOdpowiedz,
    setCzySprawdzono,
    setKolor,
    pytania,
    setIndeks,
    indeks,
    czySprawdzono
                      }){


    const nastepnePytanie = () => {
        if(indeks < pytania.length - 1) {
            setIndeks(indeks + 1)
            setWybranaOdpowiedz('')
            setCzySprawdzono(false)
            setKolor({})
        }
    }


    return (
        <div>
            <p className="paragraf">Pytanie {indeks + 1} z {liczbaPytan}</p>
            <h2 id={"tresc"}>{aktualnePytanie.question}</h2>
            <div>
                {Object.entries(aktualnePytanie.options).map(([klucz, tresc]) => (
                    <label key={klucz}
                           style={{display: 'block', margin: '8px', cursor: 'pointer', color: kolor[klucz] || 'black'}}>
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

            <br/>
            <div id="poprawne">Poprawne: {poprawne}</div>
            <div id="niePoprawne">Niepoprawne: {niepoprawne}</div>
            <GuzikiNauka indeks={indeks} liczbaPytan={liczbaPytan} wybranaOdpowiedz={wybranaOdpowiedz} sprawdzOdpowiedz={sprawdzOdpowiedz} nastepnePytanie={nastepnePytanie} czySprawdzono={czySprawdzono} />
        </div>
    );
}

export default Nauka