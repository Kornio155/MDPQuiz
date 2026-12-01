
export function Nauka({
    indeks, liczbaPytan,
    aktualnePytanie,
    kolor,
    wybranaOdpowiedz,
    setWybranaOdpowiedz,
    sprawdzOdpowiedz,
    czySprawdzono,
    nastepnePytanie,
    poprawne,
    niepoprawne,
    // tekstGuzika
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
            <button id="sprawdzGuzik" onClick={sprawdzOdpowiedz} disabled={!wybranaOdpowiedz || czySprawdzono}>
                Sprawdz odpowiedz
            </button>
            <button id="nastepnyGuzik" onClick={nastepnePytanie} disabled={!czySprawdzono}>
                {indeks === 9 ?  "Zakończ test" : "Kolejne pytanie"}
            </button>
            <br/>
            <div id="poprawne">Poprawne: {poprawne}</div>
            <div id="niePoprawne">Niepoprawne: {niepoprawne}</div>
        </div>
    );
}