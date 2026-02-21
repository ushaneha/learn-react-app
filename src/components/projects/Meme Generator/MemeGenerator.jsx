import React from "react"


export default function MemeGenerator() {
    const [meme, setMeme] = React.useState({
        topText: "One does not simply",
        bottomText: "Walk into Mordor",
        imgUrl: "http://i.imgflip.com/1bij.jpg"
    })

    const [allmemes, setAllMemes] = React.useState([])

    function random(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min
    }

    function handleChange(event){
        const {value, name} = event.currentTarget
        setMeme((prev) => ({...prev, [name]: value}))
    }

    function getNewMemeImg(){
        setMeme(prev => (
                {
                    ...prev, 
                    imgUrl: allmemes[random(0,allmemes.length-1)].url,
                    topText: "",
                    bottomText: ""
                }
        ))
    }
    
    React.useEffect(() => {
        fetch("https://api.imgflip.com/get_memes")
            .then(res => res.json())
            .then(data => setAllMemes(data.data.memes))
    }, [])  


    return (
        <main className="meme-main">
            <div className="meme-form">
                <label>Top Text
                    <input
                        type="text"
                        placeholder="One does not simply"
                        value={meme.topText}
                        name="topText"
                        onChange={handleChange}
                    />
                </label>

                <label>Bottom Text
                    <input
                        type="text"
                        placeholder="Walk into Mordor"
                        value={meme.bottomText}
                        name="bottomText"
                        onChange={handleChange}
                    />
                </label>
                <button onClick={getNewMemeImg}>Get a new meme image 🖼</button>
            </div>
            <div className="meme">
                <img src={meme.imgUrl} />
                <span className="meme-top">{meme.topText}</span>
                <span className="meme-bottom">{meme.bottomText}</span>
            </div>
        </main>
    )
}