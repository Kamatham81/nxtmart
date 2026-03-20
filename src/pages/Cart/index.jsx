import {useNavigate} from "react-router-dom"
import Header from "../../components/Header"
import "./index.css"

function Cart({cart, products, increase, decrease}) {

  const navigate = useNavigate()

  const cartItems = products.filter(p => cart[p.id])

  const total = cartItems.reduce((sum, item) => {
    return sum + item.price * cart[item.id]
  }, 0)

  if (cartItems.length === 0) {
    return (
      <div>
        <Header cart={cart}/>

        <div className="empty-cart">
          <h2>Your cart is empty</h2>
          <button onClick={() => navigate("/home")}>
            Browse Products
          </button>
        </div>
      </div>
    )
  }

  return (
    <div>

      <Header />

      <div className="cart-container">

        <h2>Items</h2>

        {cartItems.map(item => (

          <div key={item.id} className="cart-item">

            <img
              src={item.thumbnail}
              alt={item.title}
              className="cart-image"
            />

            <p>{item.title}</p>

            <div className="qty">

              <button onClick={() => decrease(item.id)}>-</button>

              <span>{cart[item.id]}</span>

              <button onClick={() => increase(item.id)}>+</button>

            </div>

            <p>₹ {item.price * cart[item.id]}</p>

          </div>

        ))}

        <div className="total-section">

          <h3>Total: ₹ {total}</h3>

          <button
            className="checkout-btn"
            onClick={() => navigate("/success")}
          >
            Checkout
          </button>

        </div>

      </div>

    </div>
  )
}

export default Cart