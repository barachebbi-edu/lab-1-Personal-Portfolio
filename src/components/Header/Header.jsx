import './Header.css'
function Header({name, tagline}) {
    return(
        <header>
        <div className="header">
            <h1>{name}</h1>
            <h2>{tagline}</h2>

            <nav>
                <ul>
                    <li>Home</li>
                    <li>About</li>
                    <li>Project</li>
                    <li>Contact</li>
                </ul>
            </nav>
        </div>
        </header>
    )
}

export default Header;