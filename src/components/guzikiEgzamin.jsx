function GuzikiEgzamin({
                           wybranaOdpowiedz,
                           liczbaPytan = 0,
                           indeks,
                           nastepnePytanie
                       }) {
    return (
        <div>
            <button
                id="nastepnyGuzik"
                onClick={nastepnePytanie}
                disabled={!wybranaOdpowiedz}
            >
                {indeks === liczbaPytan - 1 ? "Zakończ test" : "Kolejne pytanie"}
            </button>
        </div>
    );
}

export default GuzikiEgzamin;