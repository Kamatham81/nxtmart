import "./index.css"

function CategorySidebar({selectedCategory, setSelectedCategory}) {

  const categories = [
    {name: "All", value: "All"},
    {name: "Smartphones", value: "smartphones"},
    {name: "Laptops", value: "laptops"},
    {name: "Groceries", value: "groceries"}
  ]

  return (

    <div className="category-sidebar">

      <h3 className="category-title">Categories</h3>

      <ul>

        {categories.map(cat => (

          <li
            key={cat.value}
            className={
              selectedCategory === cat.value
                ? "active-category"
                : ""
            }
            onClick={() => setSelectedCategory(cat.value)}
          >

            {cat.name}

          </li>

        ))}

      </ul>

    </div>

  )
}

export default CategorySidebar