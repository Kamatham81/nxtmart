import {useEffect, useState} from "react"
import {ThreeDots} from "react-loader-spinner"
import Header from "../../components/Header"
import CategorySidebar from "../../components/CategorySidebar"
import Footer from "../../components/Footer"
import "./index.css"

function Home({cart = {}, products = [], setProducts, addItem, increase, decrease}) {
  const [search,setSearch]=useState("")

  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState("All")

  useEffect(() => {

    const getProducts = async () => {
      try {

        const response = await fetch("https://dummyjson.com/products")
        const data = await response.json()

        setProducts(data.products)

      } catch (error) {

        console.log("Error loading products", error)

      } finally {

        setLoading(false)

      }
    }

    getProducts()

  }, [setProducts])

  const filteredProducts =
  products
    .filter(product =>
      selectedCategory === "All"
        ? true
        : product.category.toLowerCase() === selectedCategory.toLowerCase()
    )
    .filter(product =>
      product.title.toLowerCase().includes(search.toLowerCase())
    )
 

  if (loading) {
    return (
      <div className="loader">
        <ThreeDots height="50" width="50" />
      </div>
    )
  }


  return (

    <div>

      <Header cart={cart} />

      <div className="home-container">

        <CategorySidebar
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        <div className="products-section">
        <input
       type="text"
       placeholder="Search products..."
       className="search-input"
       value={search}
       onChange={e => setSearch(e.target.value)}
       />


          <h2 className="section-title">Products</h2>

          <div className="products-container">

            {filteredProducts.length === 0 ? (

              <p className="no-products">No products available</p>

            ) : (

              filteredProducts.map(product => {

                const quantity = cart[product.id]

                return (

                  <div key={product.id} className="product-card">

                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      className="product-image"
                    />

                    <p className="product-name">{product.title}</p>

                    <p className="product-price">₹ {product.price}</p>

                    {!quantity ? (

                      <button
                        className="add-btn"
                        onClick={() => addItem(product.id)}
                      >
                        ADD
                      </button>

                    ) : (

                      <div className="qty-container">

                        <button onClick={() => decrease(product.id)}>
                          -
                        </button>

                        <span>{quantity}</span>

                        <button onClick={() => increase(product.id)}>
                          +
                        </button>

                      </div>

                    )}

                  </div>

                )

              })

            )}

          </div>

        </div>

      </div>

      <Footer />

    </div>

  )
}

export default Home