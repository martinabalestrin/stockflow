import './NavBar.css'

function NavBar(props) {
    return (
        <nav>
            <div>
                <h2>{props.title}</h2>
                <p>{props.subtitle}</p>
            </div>
            
            <ul>
                <li>Dashboard</li>
                <li>Products</li>
                <li>Categories</li>
            </ul>
        </nav>
    )
}

export default NavBar