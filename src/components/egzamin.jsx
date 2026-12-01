import { useState } from "react";
import GuzikiEgzamin from "./guzikiEgzamin.jsx";
import Podsumowanie from "./podsumowanie.jsx";

function Egzamin({ pytania, wylosowanePytania}) {


    const [indeks, setIndeks] = useState(0);
    const [wybranaOdpowiedz, setWybranaOdpowiedz] = useState("");
    const [czyZakonczono, setCzyZakonczono] = useState(false);

    const aktualnePytanie = wylosowanePytania[indeks];

    const nastepnePytanie = () => {
        if (indeks < wylosowanePytania.length - 1) {
            setIndeks((i) => i + 1);
            setWybranaOdpowiedz("");
        } else {
            setCzyZakonczono(true);
        }
    };

    if (czyZakonczono) {
        return <Podsumowanie/>
    }

    return (
        <div>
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
            <GuzikiEgzamin nastepnePytanie={nastepnePytanie} wybranaOdpowiedz={wybranaOdpowiedz} liczbaPytan={pytania.length} indeks={indeks} wylosowanePytania={wylosowanePytania} />
        </div>
    );
}

export default Egzamin;