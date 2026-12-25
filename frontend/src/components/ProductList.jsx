import './ProductList.css'

function ProductList({ products, onDelete, onEdit }) {
  return (
    <section className="product-list">
      <div className="list-header">
        <div>
          <h2>Products</h2>
          <p>Manage your registered inventory items.</p>
        </div>

        <span className="product-count">
          {products.length} items
        </span>
      </div>

      {products.length === 0 ? (
        <div className="empty-state">
          <p>No products registered yet.</p>
          <span>Add your first product using the form.</span>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>SKU</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {products.map(product => {
                const isLowStock =
                  product.quantity <= product.minimumStock

                return (
                  <tr key={product.id}>
                    <td>
                      <strong>{product.name}</strong>
                      <span className="product-description">
                        {product.description}
                      </span>
                    </td>

                    <td>{product.sku}</td>

                    <td>
                      {Number(product.price).toLocaleString('pt-BR', {
                        style: 'currency',
                        currency: 'BRL'
                      })}
                    </td>

                    <td>{product.quantity}</td>

                    <td>
                      <span className={`stock-status ${isLowStock ? 'low' : 'normal'}`}>
                        {isLowStock ? 'Low stock' : 'In stock'}
                      </span>
                    </td>

                    <td>
                      <div className="table-actions">
                        <button
                          className="edit-button"
                          onClick={() => onEdit(product)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-button"
                          onClick={() => onDelete(product.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export default ProductList