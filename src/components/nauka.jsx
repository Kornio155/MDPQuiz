import GuzikiPytan from "./guzikiPytan.jsx";

function Nauka({
    indeks, liczbaPytan,
    aktualnePytanie,
    kolor,
    wybranaOdpowiedz,
    setWybranaOdpowiedz,
    poprawne,
    niepoprawne,
    sprawdzOdpowiedz,
    nastepnePytanie,
    czySprawdzono
                      }){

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
            <GuzikiPytan indeks={indeks} liczbaPytan={liczbaPytan} wybranaOdpowiedz={wybranaOdpowiedz} sprawdzOdpowiedz={sprawdzOdpowiedz} nastepnePytanie={nastepnePytanie} czySprawdzono={czySprawdzono} />
        </div>
    );
}

export default Nauka