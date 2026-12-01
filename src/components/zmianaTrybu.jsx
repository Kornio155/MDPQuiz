function ZmianaTrybu({
    setTryb, tryb}){
    const zmienOpcje = () =>{
        setTryb((poprzedniTryb) =>
            poprzedniTryb === "nauka" ? "egzamin" : "nauka"
        )
    }
    return (
        <div><button id="trybGuzik" onClick={zmienOpcje}> {tryb === "nauka" ? "Zmien na tryb egzaminu" : "Zmien na tryb nauki"}</button></div>
    );
}
export default ZmianaTrybu;