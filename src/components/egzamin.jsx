import { useState } from "react";
import GuzikiEgzamin from "./guzikiEgzamin.jsx";
import Podsumowanie from "./podsumowanie.jsx";
import ZmianaTrybu from "./zmianaTrybu.jsx";

function Egzamin({ wylosowanePytania = [], setTryb, tryb}) {
    const [indeks, setIndeks] = useState(0);
    const [wybranaOdpowiedz, setWybranaOdpowiedz] = useState("");
    const [odpowiedziUzytkownika, setOdpowiedziUzytkownika] = useState([]);
    const [czyZakonczono, setCzyZakonczono] = useState(false);

    const aktualnePytanie = wylosowanePytania[indeks];

    const nastepnePytanie = () => {
        setOdpowiedziUzytkownika((poprzednie) => [...poprzednie, wybranaOdpowiedz]);

        if (indeks < wylosowanePytania.length - 1) {
            setIndeks((i) => i + 1);
            setWybranaOdpowiedz("");
        } else {
            setCzyZakonczono(true);
        }
    };

    if (czyZakonczono) {
        return (
            <Podsumowanie
                wylosowanePytania={wylosowanePytania}
                odpowiedziUzytkownika={odpowiedziUzytkownika}
            />
        );
    }

    return (
        <div id="egzaminDiv">
            <p className="paragraf">
                Pytanie {indeks + 1} z {wylosowanePytania.length}
            </p>
            <h2 id={"tresc"}>{aktualnePytanie.question}</h2>
            <div>
                {Object.entries(aktualnePytanie.options).map(([klucz, tresc]) => (
                    <label
                        key={klucz}
                        style={{ display: "block", margin: "8px", cursor: "pointer" }}
                    >
                        <input
                            type="radio"
                            name="quizOdpowiedz"
                            value={klucz}
                            checked={wybranaOdpowiedz === klucz}
                            onChange={(e) => setWybranaOdpowiedz(e.target.value)}
                        />{" "}
                        <strong>{klucz.toUpperCase()}: </strong> {tresc}
                    </label>
                ))}
            </div>
            <GuzikiEgzamin
                nastepnePytanie={nastepnePytanie}
                wybranaOdpowiedz={wybranaOdpowiedz}
                liczbaPytan={wylosowanePytania.length}
                indeks={indeks}
            />
            <ZmianaTrybu setTryb={setTryb} tryb={tryb} />
        </div>
    );
}

export default Egzamin;