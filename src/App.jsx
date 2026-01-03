import { useEffect, useState } from 'react'
import productData from "./data/products"
import ProductList from './components/ProductList';
import ProductCard from './components/ProductCard';
import SearchBar from './components/SearchBar';
import ProductForm from './components/ProductForm';
import Pagination from './components/Pagination';
import './App.css'

function App() {
  const [products, setProducts] = useState(productData);
  const [view, setView] = useState("list");
  const [editingProduct, setEditingProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const ITEMS_PER_PAGE = 5;

  // ✅ 1. DERIVED FILTERED DATA (FIRST!)
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ✅ 2. PAGINATION CALCULATION (AFTER FILTERING)
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);

  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // ✅ 3. RESET PAGE ON SEARCH
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const handleEdit = (product) => {
    setEditingProduct(product);
  };

  const handleSave = (product) => {
    if (product.id) {
      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? product : p))
      );
    } else {
      setProducts((prev) => [
        ...prev,
        { ...product, id: Date.now() }
      ]);
    }
    setEditingProduct(null);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Product Dashboard</h1>

      <ProductForm
        onSave={handleSave}
        editingProduct={editingProduct}
        onCancel={() => setEditingProduct(null)}
      />

      <SearchBar onSearch={setSearchTerm} />

      {/* Toggle Buttons */}
      <div style={{ marginBottom: "15px" }}>
        <button onClick={() => setView("list")}
        style={{
          background: view === "list" ? "#007bff" : "#eee",
          color: view === "list" ? "#fff" : "#000",
          marginRight: "10px",
          padding: "8px 12px",
          border: "none",
          borderRadius: "5px"
        }}
          >
          List View
          </button>
        <button onClick={() => setView("card")} 
        style={{
          background: view === "card" ? "#007bff" : "#eee",
          color: view === "card" ? "#fff" : "#000",
          padding: "8px 12px",
          border: "none",
          borderRadius: "5px"
        }}
        >
          Card View
        </button>
      </div>

      {/* Product View */}
      {view === "list" ? (
        <ProductList products={paginatedProducts} onEdit={handleEdit} />
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
            gap: "15px"
          }}
        >
          {paginatedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onEdit={handleEdit}
            />
          ))}
        </div>
      )}

      {/* ✅ Pagination rendered ONCE */}
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
}

export default App;
