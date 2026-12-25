import './ProductForm.css'

function ProductForm({
  productName,
  setProductName,
  productSku,
  setProductSku,
  productDescription,
  setProductDescription,
  productPrice,
  setProductPrice,
  productQuantity,
  setProductQuantity,
  productMinimumStock,
  setProductMinimumStock,
  onAddProduct,
  editingProduct,
  onCancel
}) {
  return (
    <form className="product-form" onSubmit={onAddProduct}>
      <div className="form-header">
        <h2>{editingProduct ? 'Edit product' : 'Add new product'}</h2>
        <p>
          {editingProduct
            ? 'Update the product information.'
            : 'Fill in the details to register a product.'}
        </p>
      </div>

      <label>
        Product name
        <input
          type="text"
          placeholder="e.g. Wireless Mouse"
          value={productName}
          onChange={event => setProductName(event.target.value)}
          required
        />
      </label>

      <label>
        SKU
        <input
          type="text"
          placeholder="e.g. ELEC-001"
          value={productSku}
          onChange={event => setProductSku(event.target.value)}
          required
        />
      </label>

      <label>
        Description
        <input
          type="text"
          placeholder="Product description"
          value={productDescription}
          onChange={event => setProductDescription(event.target.value)}
        />
      </label>

      <label>
        Price (R$)
        <input
          type="number"
          step="0.01"
          min="0"
          placeholder="0.00"
          value={productPrice}
          onChange={event => setProductPrice(event.target.value)}
          required
        />
      </label>

      <div className="form-row">
        <label>
          Quantity
          <input
            type="number"
            min="0"
            placeholder="0"
            value={productQuantity}
            onChange={event => setProductQuantity(event.target.value)}
            required
          />
        </label>

        <label>
          Minimum stock
          <input
            type="number"
            min="0"
            placeholder="0"
            value={productMinimumStock}
            onChange={event => setProductMinimumStock(event.target.value)}
            required
          />
        </label>
      </div>

      <div className="form-actions">
        {editingProduct && (
          <button
            className="button-secondary"
            type="button"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}

        <button className="button-primary" type="submit">
          {editingProduct ? 'Save changes' : 'Add product'}
        </button>
      </div>
    </form>
  )
}

export default ProductForm