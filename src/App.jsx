import {BrowserRouter, Routes, Route} from "react-router-dom"
import {useState} from "react"

import Login from "./pages/Login"
import Home from "./pages/Home"
import Cart from "./pages/Cart"
import Success from "./pages/Success"

function App() {

  const [cart, setCart] = useState({})
  const [products, setProducts] = useState([])

  const addItem = (id) => {
    setCart({...cart, [id]: 1})
  }

  const increase = (id) => {
    setCart({...cart, [id]: cart[id] + 1})
  }

  const decrease = (id) => {
    if (cart[id] === 1) {
      const newCart = {...cart}
      delete newCart[id]
      setCart(newCart)
    } else {
      setCart({...cart, [id]: cart[id] - 1})
    }
  }

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />

        <Route
          path="/home"
          element={
            <Home
              cart={cart}
              products={products}
              setProducts={setProducts}
              addItem={addItem}
              increase={increase}
              decrease={decrease}
            />
          }
        />

        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              products={products}
              increase={increase}
              decrease={decrease}
            />
          }
        />

        <Route path="/success" element={<Success cart={cart} />} />

      </Routes>

    </BrowserRouter>

  )
}

export default App