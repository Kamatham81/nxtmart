import {useNavigate} from "react-router-dom"
import Header from "../../components/Header"
import "./index.css"

function Success({cart}) {

  const navigate = useNavigate()

  const goHome = () => {
    navigate("/home")
  }

  return (

    <div>

      <Header cart={cart} />

      <div className="success-container">

        <img
          src="https://cdn-icons-png.flaticon.com/512/190/190411.png"
          alt="success"
          className="success-img"
        />

        <h2>Payment Successful</h2>

        <p>Your order has been placed successfully.</p>

        <button onClick={goHome}>
          Continue Shopping
        </button>

      </div>

    </div>
  )
}

export default Success