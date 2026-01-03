function ProductCard({ product, onEdit }) {
    return (
        <div 
        style={{
            border: "1px solid #ccc",
            padding: "15px",
            borderRadius: "8px",
        }}
        >
            <h3>{product.name}</h3>
            <p><b>Price:</b> {product.price}</p>
            <p><b>Category:</b> {product.category}</p>
            <p><b>Stock:</b> {product.stock}</p>
            <button onClick={() => onEdit(product)}>Edit</button>
        </div>
    );
}

export default ProductCard;