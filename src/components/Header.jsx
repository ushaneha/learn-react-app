import logo from '.././logo.svg'

export default function Header() {
    return (
        <header className="header">
            <div className='header-heading'>
                <img className='logo' src={logo} width="60px" alt="React logo" />
                <span className='heading'>React Concepts</span>
            </div>

            <nav className='header-nav'>
                <ul className="nav-list">
                    <li className="nav-list-item">Pricing</li>
                    <li className="nav-list-item">About</li>
                    <li className="nav-list-item">Contact</li>
                </ul>
            </nav>
        </header>
    )
}