import {Link} from "react-router-dom"
import "./index.css"

function Header({cart}) {

  const cartCount = Object.values(cart || {}).reduce(
    (sum, qty) => sum + qty,
    0
  )

  return (

    <div className="header">

      <div className="logo-container">

        <img
          src="https://cdn-icons-png.flaticon.com/512/3081/3081559.png"
          alt="logo"
          className="logo-img"
        />

        <h2 className="logo-text">NxtMart</h2>

      </div>

      <div className="nav">

        <Link to="/home">Home</Link>

        <Link to="/cart">
          Cart {cartCount > 0 && <span>({cartCount})</span>}
        </Link>

        <button className="logout-btn">
          Logout
        </button>

      </div>

    </div>

  )
}

export default Header