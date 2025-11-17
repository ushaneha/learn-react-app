export default function JokeCard(props){
    console.log(props.jokes)

    const {Setup, Punchline, Upvotes, Downvotes, Comments, Ispun} = props.jokes
    console.log({Setup, Punchline})
    return (
        <div className="joke-card">
            {Setup && <p className="joke-question">{Setup}</p>}
            <p className="joke-answer">{Punchline}</p>
            <div className="joke-reacts">
                <p>Up: {Upvotes}</p>
                <p>Down: {Downvotes}</p>
            </div>
        </div>
    )
}