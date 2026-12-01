function GuzikiPytan({
    indeks,
    sprawdzOdpowiedz,
    czySprawdzono,
    nastepnePytanie,
    wybranaOdpowiedz,
    liczbaPytan

                     }){
    return (
        <div>
            <button id="sprawdzGuzik" onClick={sprawdzOdpowiedz} disabled={!wybranaOdpowiedz || czySprawdzono}>
                Sprawdz odpowiedz
            </button>
            <button id="nastepnyGuzik" onClick={nastepnePytanie} disabled={!czySprawdzono}>
                {indeks === (liczbaPytan - 1) ?  "Zakończ test" : "Kolejne pytanie"}
            </button>
        </div>
    )
}
export default GuzikiPytan