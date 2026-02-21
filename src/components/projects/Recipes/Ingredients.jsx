export default function Ingredients(props){

    return (
        <>
        <div className="recipe-ing-container">
            {props.ingredients.length > 0 && <h2>Ingredients on Hand</h2>}
            <ul className="recipe-ing-list">
                {props.ingredients.map(ing => {
                        return <li key={ing} className="recipe-ing-list-item">{ing}</li>
                    })
                }
            </ul>
        </div>
        {props.ingredients.length > 3 && <div className="recipe-get-container">
            <div ref={props.recipeSection}>
                <h3 className="recipe-get-h3">Ready for a recipe?</h3>
                <p className="recipe-get-p">Generate a recipe from your list of ingredients.</p>
            </div>
            <button className="recipe-get-button" disabled={props.isLoading} onClick={props.getRecipe}>{props.isLoading ? "Loading..." : "Get a recipe"}</button>
        </div>}
    </>
    )
}