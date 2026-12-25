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
        <form onSubmit={onAddProduct}>
          <h2>Add new product</h2>

          <input
            type='text'
            placeholder='Product name'
            value={productName}
            onChange={(event) => setProductName(event.target.value)}
          />

          <input
            type='text'
            placeholder='SKU'
            value={productSku}
            onChange={(event) => setProductSku(event.target.value)}
          />

          <input
            type='text'
            placeholder='Description'
            value={productDescription}
            onChange={(event) => setProductDescription(event.target.value)}
          />

          <input
            type='number'
            step={0.01}
            placeholder='Price'
            value={productPrice}
            onChange={(event) => setProductPrice(event.target.value)}
          />

          <input
            type='number'
            placeholder='Quantity'
            value={productQuantity}
            onChange={(event) => setProductQuantity(event.target.value)}
          />

          <input
            type='number'
            placeholder='Minimum Stock'
            value={productMinimumStock}
            onChange={(event) => setProductMinimumStock(event.target.value)}
          />

          {editingProduct && (
            <button type='button' onClick={onCancel}>
              Cancel
            </button>
          )}

          <button type='submit'>
            {editingProduct ? 'Save changes' : 'Add product'}
          </button>

        </form>
    )
}

export default ProductForm