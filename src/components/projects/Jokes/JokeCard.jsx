import React from "react"

export default function JokeCard(props){
    console.log(props.jokes)

    const {Setup, Punchline, Upvotes, Downvotes, Comments, Ispun} = props.jokes
    console.log({Setup, Punchline})

    const [isShown, setIsShown] = React.useState(false)

    function toggleIsShown(){
        setIsShown(prev => !prev)
        // alert(isShown)
    }

    return (
        <div className="joke-card">
            {Setup && <p className="joke-question">{Setup}</p>}
            {isShown && <p className="joke-answer">{Punchline}</p>}
            <div className="joke-reacts">
                <p>Up: {Upvotes}</p>
                <button onClick={toggleIsShown}>{isShown? "Hide":"Show"} Punchline</button>
                <p>Down: {Downvotes}</p>
            </div>
        </div>
    )
}