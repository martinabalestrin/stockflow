function ProductForm({
    productName,
    setProductName,
    productQuantity,
    setProductQuantity,
    onAddProduct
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
            type='number'
            placeholder='Quantity'
            value={productQuantity}
            onChange={(event) => setProductQuantity(event.target.value)}
          />

          <button type='submit'>Add product</button>
        </form>
    )
}

export default ProductForm