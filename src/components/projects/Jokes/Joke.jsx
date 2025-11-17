import JokeCard from "./JokeCard";

export default function Joke(){
const jokes = [
    {
        "Setup": "I got my daughter a fridge for her birthday",
        "Punchline": "I can't wait to see her face light up when she opens it",
        "Upvotes": 10,
        "Downvotes": 2,
        "Ispun": true,
        "Comments": []
    },
    {
        "Setup": "How did the hacker escape the police?",
        "Punchline": "He just ransomware!",
        "Upvotes": 11,
        "Downvotes": 4,
        "Ispun": true,
        "Comments": []
    },
    {
        "Setup": "Why don't pirates travel on mountain roads?",
        "Punchline": "Scurvy",
        "Upvotes": 10,
        "Downvotes": 1,
        "Ispun": true,
        "Comments": []
    },
    {
        "Setup": "Why do bees stay in the hive in the winter?",
        "Punchline": "Swarm",
        "Upvotes": 9,
        "Downvotes": 0,
        "Ispun": true,
        "Comments": []
    },
    {
        "Setup": "What's the best thing about Switzerland?",
        "Punchline": "I don't know, but the flag is a big plus!",
        "Upvotes": 8,
        "Downvotes": 1,
        "Ispun": false,
        "Comments": []
    },
    {
        "Punchline": "It's hard to explain puns to kleptomaniacs because they always take things literally.",
        "Upvotes": 7,
        "Downvotes": 2,
        "Ispun": true,
        "Comments": []
    }
]

//     return (
//         <div>
//             <h3 className="joke-heading">Jokes: </h3>
//             <div className="joke-container">
//                 <JokeCard 
//                     props={jokes[0]}
//                 />
//                 <JokeCard 
//                     props={jokes[0]}
//                 />
//                 <JokeCard 
//                     props={jokes[0]}
//                 />
//                 <JokeCard 
//                     props={jokes[0]}
//                 />
//                 <JokeCard 
//                     props={jokes[0]}
//                 />
//                 <JokeCard 
//                     props={jokes[0]}
//                 />
//             </div>
//         </div>
//     )
// }




    const jokeElements = jokes.map((joke) => {
        return <JokeCard jokes={joke} />
    })
    return (
        <main>
            {jokeElements}
        </main>
    )
}