import './NavBar.css'

function NavBar({ title, subtitle }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">S</div>

        <div>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
      </div>

      <div className="sidebar-section">
        <span className="sidebar-label">MENU</span>

        <ul>
            <li className="nav-item active">
                <a href="#dashboard">Dashboard</a>
            </li>

            <li className="nav-item">
                <a href="#products">Products</a>
            </li>

            <li className="nav-item disabled">
                <span>Categories</span>
                <small>Soon</small>
            </li>
        </ul>
      </div>

      <div className="sidebar-footer">
        <span className="status-dot"></span>
        Inventory system
      </div>
    </aside>
  )
}

export default NavBar