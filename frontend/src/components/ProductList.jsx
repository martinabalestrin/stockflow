function ProductList({products, onDelete}) {
    return (
        <section>
          <h2>Products</h2>

          {products.map((product) => (
            <div key={product.id}>
              <h3>{product.name}</h3>
              <p>Quantity: {product.quantity}</p>

              <button onClick={() => onDelete(product.id)}>
                Delete
              </button>
            </div>
          ))}
        </section>
    )
}

export default ProductList