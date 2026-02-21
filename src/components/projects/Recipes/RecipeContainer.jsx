import Header from "./Header";
import React from "react"
import Recipe from "./Recipe";
import Ingredients from "./Ingredients";
import {getRecipeFromMistral} from "./ai.js"


export default function RecipeContainer(){
    const [ingredients, setIngredients] = React.useState([])
    const [recipeData, setRecipeData] = React.useState("")
    const [isLoading, setIsLoading] = React.useState(false)
    const recipeSection = React.useRef(null)

    React.useEffect(() => {
        if(recipeData !== "" && recipeSection.current !== null){
        recipeSection.current.scrollIntoView({behavior: "smooth"})
        }

    }, [recipeData])

    function addIngredient(formData){
        // alert("button clicked!")
        const newIng = formData.get("ingredient")
        if (newIng !== "") {
            setIngredients(prev => [...prev, newIng])
        }
    }


    async function getRecipe(){
        setIsLoading(true)
        const data = await getRecipeFromMistral(ingredients)
        setIsLoading(false)
        setRecipeData(data)
    }


    return (
        <>
        <Header />
        <div className="recipe-container">
            <form action={addIngredient}>
                <div className="recipe-form-container">
                    <input type="text" name="ingredient" placeholder="e.g. Eggs" id="ingredient" className="recipe-input recipe-input-text"/>
                    <button className="recipe-input recipe-input-button">+ Add ingredient</button>
                </div>
            </form>
            <Ingredients ref={recipeSection} ingredients={ingredients} getRecipe={getRecipe} isLoading={isLoading}/>
                <Recipe recipeData={recipeData} />
        </div>
        </>
    )

}


{
    // Is state important to know?

/* export default function App() {
    
    // Challenge: Replace our hard-coded "Yes" on the page with 
    // some state initiated with React.useState()
     
    const result = React.useState("Yes")
    console.log(result) // ['Yes', f()]
    
    return (
        <main>
            <h1 className="title">Is state important to know?</h1>
            <button className="value">{result[0]}</button>
        </main>
    )
} */
}


{/* <div
  onClick={e => console.log('onClick')}
  onMouseEnter={e => console.log('onMouseEnter')}
  onMouseOver={e => console.log('onMouseOver')}
  onMouseDown={e => console.log('onMouseDown')}
  onMouseUp={e => console.log('onMouseUp')}
  onMouseLeave={e => console.log('onMouseLeave')}
/> */}
