
import { useState, useEffect } from 'react'
import { 
  getProducts, 
  createProduct, 
  deleteProduct as deleteProductRequest,
  updateProduct
} from './services/ProductService'

import './App.css'
import NavBar from './components/NavBar'
import ProductList from './components/ProductList'
import ProductForm from './components/ProductForm'

function App() {

  // States
  const [count, setCount] = useState(0)
  const [products, setProducts] = useState([])

  const [productName, setProductName] = useState('')
  const [productQuantity, setProductQuantity] = useState('')
  const [productSku, setProductSku] = useState('')
  const [productDescription, setProductDescription] = useState('')
  const [productPrice, setProductPrice] = useState('')
  const [productMinimumStock, setProductMinimumStock] = useState('')

  const [editingProduct, setEditingProduct] = useState(null)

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
  async function addProduct(event) {
    event.preventDefault()

    const productData = {
      name: productName,
      sku: productSku,
      description: productDescription,
      price: productPrice,
      quantity: Number(productQuantity),
      minimumStock: Number(productMinimumStock)
    }

    try {
      if (editingProduct) {
        const response = await updateProduct(
          editingProduct.id,
          productData
        )

        setProducts(currentProducts =>
          currentProducts.map(product =>
            product.id === editingProduct.id
              ? response.data
              : product
          )
        )

        setEditingProduct(null)
      }

      else {
        const response = await createProduct(newProduct)

        setProducts(currentProducts => [
          ...currentProducts, 
          response.data
        ])
      }

      setProductName('')
      setProductSku('')
      setProductDescription('')
      setProductPrice('')
      setProductQuantity('')
      setProductMinimumStock('')
    }
    catch (error) {
      console.error('Error saving product: ', error.response?.data || error)
    }
  }

  async function deleteProduct(productId) {
    try {
      await deleteProductRequest(productId)
      
      setProducts(currentProducts => 
        currentProducts.filter((product) => product.id != productId)
      )
    }
    catch (error) {
      console.error('Error deleting product: ', error.response?.data || error)
    }
  }

  function startEditing(product) {
    setEditingProduct(product)

    setProductName(product.name)
    setProductSku(product.sku)
    setProductDescription(product.description || '')
    setProductPrice(product.price)
    setProductQuantity(product.quantity)
    setProductMinimumStock(product.minimumStock)
  }

  function cancelEditing() {
    setEditingProduct(null)

    setProductName('')
    setProductSku('')
    setProductDescription('')
    setProductPrice('')
    setProductQuantity('')
    setProductMinimumStock('')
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
          productSku={productSku}
          setProductSku={setProductSku}
          productDescription={productDescription}
          setProductDescription={setProductDescription}
          productPrice={productPrice}
          setProductPrice={setProductPrice}
          productQuantity={productQuantity}
          setProductQuantity={setProductQuantity}
          productMinimumStock={productMinimumStock}
          setProductMinimumStock={setProductMinimumStock}
          onAddProduct={addProduct}
          editingProduct={editingProduct}
          onCancel={cancelEditing}
        />

        <ProductList
          products={products}
          onDelete={deleteProduct}
          onEdit={startEditing}
        />
      </main>
    </>
  )
}

export default App
