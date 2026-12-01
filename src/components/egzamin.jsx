import { useState } from "react";

function Egzamin({ pytania, wylosowanePytania}) {


    const [indeks, setIndeks] = useState(0);
    const [wybranaOdpowiedz, setWybranaOdpowiedz] = useState("");

    const aktualnePytanie = wylosowanePytania[indeks];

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
        </div>
    );
}

export default Egzamin;