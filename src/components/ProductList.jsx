function ProductList({ products, onEdit }) {
    return (
        <table 
         border="1"
         width="100%"
         cellPadding="10"
         style={{ borderCollapse: "collapse", marginTop: "20px" }}
        >
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Cattegory</th>
                    <th>Stock</th>
                    <th>Action</th>
                </tr>
            </thead>

            <tbody>
                {products.length === 0 ? (
                    <tr>
                        <td colSpan="5" style={{ textAlign: "center" }}>
                            No products found
                        </td>
                    </tr>
                ) : (
                    products.map((product) => (
                        <tr key={product.id}>
                            <td>{product.name}</td>
                            <td>{product.price}</td>
                            <td>{product.categgory}</td>
                            <td>{product.stock}</td>
                            <td>
                                <button onClick={() => onEdit(product)}>Edit</button>
                            </td>
                        </tr>
                    ))
                )}
            </tbody>
        </table>
    );
}

export default ProductList;