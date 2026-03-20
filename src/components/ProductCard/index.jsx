import {useContext} from "react"
import {CartContext} from "../../context/CartContext"
import "./index.css"

function ProductCard({product}) {

  const {cartItems, addToCart, increaseQty, decreaseQty} =
    useContext(CartContext)

  const cartItem = cartItems.find(
    item => item.id === product.id
  )

  return (
    <div className="product-card">

      <img
        src={product.image}
        alt={product.title}
        className="product-image"
      />

      <h3>{product.title}</h3>

      <p>Price: ${product.price}</p>

      {cartItem ? (
        <div>

          <button onClick={() => decreaseQty(product.id)}>
            -
          </button>

          <span>{cartItem.quantity}</span>

          <button onClick={() => increaseQty(product.id)}>
            +
          </button>

        </div>
      ) : (

        <button
          className="add-btn"
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>

      )}

    </div>
  )
}

export default ProductCard