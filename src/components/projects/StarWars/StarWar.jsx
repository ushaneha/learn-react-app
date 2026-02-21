import React from "react"


// how useEffects stop infinite loop of rendering caused by setState function inside API promise
// useEffect(setup, dependencies?) - based on dependencies array, the use effect decides if given callback function needs to be rerun or not
// when value of dependencies array changes, then callback function in useEffect is runs, else doesn't

export default function StarWar() {
    const [starWarsData, setStarWarsData] = React.useState({})
    const [count, setCount] = React.useState(1)
    
    console.log("Rendered!")
    
    React.useEffect(() => {
        fetch(`https://swapi.dev/api/people/${count}`)
            .then(res => res.json())
            .then(data => setStarWarsData(data))
    }, [count])
    // }, []) or provide empty array 
    
    return (
        <div>
            <h2>The count is {count}</h2>
            <button onClick={() => setCount(prevCount => prevCount + 1)}>Get Next Character</button>
            <pre>{JSON.stringify(starWarsData, null, 2)}</pre>
        </div>
    )
}


// 4. When does React run your useEffect function? When does it NOT run
//    the effect function?
// - As soon as the component renders for the first time
// - On every re-render of the component (assuming no dependencies array)
// - Will NOT run the effect when the values of the dependencies in the
//   array stay the same between renders


// 5. How would you explain what the "dependecies array" is?
// - Second parameter to the useEffect function
// - A way for React to know whether or not it should re-run the effect function