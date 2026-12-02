function Podsumowanie({ wylosowanePytania = [], odpowiedziUzytkownika = [] }) {
    const liczbaPoprawnych = wylosowanePytania.reduce((suma, pytanie, i) => {
        return odpowiedziUzytkownika[i] === pytanie.correct_answer ? suma + 1 : suma;
    }, 0);

    return (
        <div>
            <h2>Podsumowanie</h2>
            <p className="paragraf">
                Wynik: {liczbaPoprawnych} poprawnych z {wylosowanePytania.length} pytań.
            </p>

            {wylosowanePytania.map((pytanie, i) => {
                const odpUzytkownika = odpowiedziUzytkownika[i];
                const poprawna = pytanie.correct_answer;

                return (
                    <div key={pytanie.id ?? i} style={{ marginBottom: "24px" }} id="pytanieDiv">
                        <p className="paragraf">
                            Pytanie {i + 1} z {wylosowanePytania.length}
                        </p>
                        <h2 id="tresc">{pytanie.question}</h2>
                        <div>
                            {Object.entries(pytanie.options).map(([klucz, tresc]) => {
                                let kolor = "black";
                                if (klucz === poprawna) {
                                    kolor = "green";
                                } else if (klucz === odpUzytkownika) {
                                    kolor = "red";
                                }

                                return (
                                    <div
                                        key={klucz}
                                        style={{
                                            display: "block",
                                            margin: "8px",
                                            color: kolor
                                        }}
                                    >
                                        <strong>{klucz.toUpperCase()}: </strong> {tresc}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default Podsumowanie;