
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
  const [products, setProducts] = useState([])
  const [productName, setProductName] = useState('')
  const [productQuantity, setProductQuantity] = useState('')
  const [productSku, setProductSku] = useState('')
  const [productDescription, setProductDescription] = useState('')
  const [productPrice, setProductPrice] = useState('')
  const [productMinimumStock, setProductMinimumStock] = useState('')

  const [editingProduct, setEditingProduct] = useState(null)
  const [feedback, setFeedback] = useState(null)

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
    setFeedback(null)

    const productData = {
      name: productName,
      sku: productSku,
      description: productDescription,
      price: Number(productPrice),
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

        setFeedback({
          type: 'success',
          message: 'Product updated successfully!'
        })
      }

      else {
        const response = await createProduct(productData)

        setProducts(currentProducts => [
          ...currentProducts, 
          response.data
        ])

        setFeedback({
          type: 'success',
          message: 'Product created successfully!'
        })
      }

      setProductName('')
      setProductSku('')
      setProductDescription('')
      setProductPrice('')
      setProductQuantity('')
      setProductMinimumStock('')
    }
    catch (error) {
      console.error(
        'Error saving product: ', 
        error.response?.data || error
      )

      setFeedback({
        type: 'error',
        message: 'Could not save product. Please try again.'
      })
    }
  }

  async function deleteProduct(productId) {
    setFeedback(null)

    try {
      await deleteProductRequest(productId)
      
      setProducts(currentProducts => 
        currentProducts.filter((product) => product.id !== productId)
      )

      setFeedback({
        type: 'success',
        message: 'Product deleted successfully!'
      })
    }
    catch (error) {
      console.error(
        'Error deleting product: ',
         error.response?.data || error
      )

      setFeedback({
        type: 'error',
        message: 'Could not delete product. Please try again.'
      })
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

  const totalProducts = products.length
  const totalUnits = products.reduce(
    (total, product) => total + product.quantity, 0
  )

  const lowStockProducts = products.filter(
    product => product.quantity <= product.minimumStock
  ).length
 
  // Interface
  return (
    <div className="app-layout">
      <NavBar
        title="StockFlow"
        subtitle="Inventory Management"
      />

      <main className="main-content">
        <header className="page-header" id="dashboard">
          <div>
            <p className="eyebrow">INVENTORY OVERVIEW</p>
            <h1>Dashboard</h1>
            <p className="page-description">
              Manage your products and keep track of your inventory.
            </p>
          </div>
        </header>

        <section className="stats-grid">
          <div className="stat-card">
            <span className="stat-label">Total Products</span>
            <strong>{totalProducts}</strong>
            <span className="stat-description">Registered products</span>
          </div>

          <div className="stat-card">
            <span className="stat-label">Total Units</span>
            <strong>{totalUnits}</strong>
            <span className="stat-description">Units in inventory</span>
          </div>

          <div className="stat-card">
            <span className="stat-label">Low Stock</span>
            <strong>{lowStockProducts}</strong>
            <span className="stat-description">Products requiring attention</span>
          </div>
        </section>

        <section className="workspace-grid">
          <div className="form-panel">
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
          </div>

          <div className="products-panel" id="products">
            {feedback && (
              <div className={`feedback ${feedback.type}`}>
                {feedback.message}
              </div>
            )}

            <ProductList
              products={products}
              onDelete={deleteProduct}
              onEdit={startEditing}
            />
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
