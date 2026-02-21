import React from "react"
import Count from "./Count"

export default function Counter() {
    
    const [count, setCount] = React.useState(0)
    /**
     * Challenge: 
     * Create a function called `add` that runs
     * when the + button is clicked. (Can just console.log("add") for now)
     */
    /**
     * Note: if you ever need the old value of state
     * to help you determine the new value of state,
     * you should pass a callback function to your
     * state setter function(=>) instead of using
     * state directly(count+1). This callback function will
     * receive the old value of state as its parameter,
     * which you can then use to determine your new
     * value of state.
     */
    function add(){
        setCount(count + 1)
    }

    function substract(){
        setCount(prevCount => prevCount-1
        )
    }

    function reset(){
        setCount(0)
    }

    return (
        <div className="counter-body">
            <main className="counter-container">
                <h1>How many times will Bob say "state" in this section?</h1>
                <div className="counter">
                    <button onClick={substract} className="minus" aria-label="Decrease count">–</button>
                    <Count number={count}/>
                    <button onClick={add} className="plus" aria-label="Increase count">+</button>
                </div>
                <button onClick={reset} className="reset" aria-label="Reset count">Reset</button>
            </main>
        </div>
    )
}