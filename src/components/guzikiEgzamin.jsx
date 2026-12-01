function GuzikiEgzamin({
    wybranaOdpowiedz,
    indeks,
    nastepnePytanie,
    wylosowanePytania

                     }){
    return (
        <div>
            <button id="nastepnyGuzik" onClick={nastepnePytanie} disabled={!wybranaOdpowiedz}>
                {indeks === (wylosowanePytania.length - 1) ?  "Zakończ test" : "Kolejne pytanie"}
            </button>
        </div>
    )
}
export default GuzikiEgzamin