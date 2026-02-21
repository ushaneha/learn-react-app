import ReactMarkdown from 'react-markdown'

export default function Recipe(props) {
    return (
         props.recipeData !== "" &&
        (<section aria-live='polite'>
            <h2>Chef Claude Recommends:</h2>
           <ReactMarkdown>{props.recipeData}</ReactMarkdown>
        </section>)
    )
}