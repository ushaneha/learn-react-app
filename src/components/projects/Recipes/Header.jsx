import RecipeLogo from '../../../assets/RecipeLogo.jpg'

export default function Header(){
    return (
        <div className="recipe-header">
            <img src={RecipeLogo} alt="logo" className='recipe-logo' />
            <h2 className='recipe-heading'>mimi's cooking guide</h2>
        </div>
    )
}