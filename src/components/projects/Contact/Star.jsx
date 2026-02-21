import starFilled from "../../../assets/icons/starFilled.png"
import starEmpty from "../../../assets/icons/starEmpty.png"


export default function Star(props){
    return(
        <button
        onClick={props.handleClick}
        aria-pressed={props.isFilled}
        aria-label={props.isFilled ? "Remove from favorites" : "Add to favorites"}
        className="favorite-button"
    >
        <img
            src={props.isFilled?starFilled:starEmpty}
            alt="empty star icon"
            className="favorite"
        />
    </button>
    )
}