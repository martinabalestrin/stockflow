
import { useState, useEffect } from 'react'
import { getProducts } from './services/ProductService'

import './App.css'
import NavBar from './components/NavBar'
import ProductList from './components/ProductList'
import ProductForm from './components/ProductForm'

function App() {

  // States
  const [count, setCount] = useState(0)
  const [productName, setProductName] = useState('')
  const [productQuantity, setProductQuantity] = useState('')

  const [products, setProducts] = useState([])

  useEffect(() => {
    getProducts()
      .then(response => {
        setProducts(response.data)
      })
      .catch(error => {
        console.error('Error fetching products:', error)
      })
  }, [])

  // Functions
  function addProduct(event) {
    event.preventDefault()

    const newProduct = {
      id: Date.now(),
      name: productName,
      quantity: Number(productQuantity)
    }

    setProducts(currentProducts => [...currentProducts, newProduct])

    setProductName('')
    setProductQuantity('')
  }

  function deleteProduct(productId) {
    setProducts(currentProducts => 
      currentProducts.filter((product) => product.id != productId)
    )
  }
 
  // Interface
  return (
    <>
      <NavBar 
        title="StockFlow" 
        subtitle="Inventory Management" 
      />

      <main>
        <h1>Welcome to StockFlow</h1>
        <p>Inventory Management System</p>

        <h2>Counter: {count}</h2>

        <button onClick={() => setCount(count + 1)}>
          Add
        </button>
        <button onClick={() => setCount(count > 0 ? count - 1 : 0)}>
          Remove
        </button>

        <ProductForm
          productName={productName}
          setProductName={setProductName}
          productQuantity={productQuantity}
          setProductQuantity={setProductQuantity}
          onAddProduct={addProduct}
        />

        <ProductList
          products={products}
          onDelete={deleteProduct}
        />
      </main>
    </>
  )
}

export default App
