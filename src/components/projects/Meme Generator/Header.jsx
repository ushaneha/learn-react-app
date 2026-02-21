import trollFace from "../../../assets/troll-face.png"

export default function MemeHeader() {
    return (
        <header className="meme-header">
            <img 
                src={trollFace} 
            />
            <h1>Meme Generator</h1>
        </header>
    )
}