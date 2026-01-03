import { useEffect, useState } from "react";

function ProductForm({ onSave, editingProduct, onCancel }) {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
    description: ""
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingProduct) {
      setFormData({
        id: editingProduct.id,
        name: editingProduct.name || "",
        price: editingProduct.price || "",
        category: editingProduct.category || "",
        stock: editingProduct.stock || "",
        description: editingProduct.description || ""
      });
    }
  }, [editingProduct]);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.price) newErrors.price = "Price is required";
    if (!formData.category.trim()) newErrors.category = "Category is required";
    return newErrors;
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSave(formData);

    setFormData({
      name: "",
      price: "",
      category: "",
      stock: "",
      description: ""
    });

    setErrors({});
  };

  /* ---------- INLINE STYLES ---------- */

  const formStyle = {
    maxWidth: "500px",
    marginBottom: "25px",
    padding: "20px",
    backgroundColor: "#3a3a3aff",
    borderRadius: "8px"
  };

  const inputStyle = {
    width: "90%",
    padding: "10px",
    marginBottom: "12px",
    backgroundColor: "#1b1b1bff",
    color: "#fff",
    border: "1px solid #fff",
    borderRadius: "5px",
    fontSize: "14px",
    outline: "none"
  };

  const textareaStyle = {
    ...inputStyle,
    minHeight: "90px",
    resize: "vertical"
  };

  const errorStyle = {
    color: "#ffdddd",
    fontSize: "12px",
    marginTop: "-8px",
    marginBottom: "8px"
  };

  const primaryBtn = {
    padding: "8px 16px",
    backgroundColor: "#000",
    color: "#fff",
    border: "1px solid #fff",
    borderRadius: "5px",
    cursor: "pointer"
  };

  const secondaryBtn = {
    ...primaryBtn,
    marginLeft: "10px"
  };

  /* ---------------------------------- */

  return (
    <form style={formStyle} onSubmit={handleSubmit}>
      <h2 style={{ marginBottom: "15px" }}>
        {editingProduct ? "Edit Product" : "Add Product"}
      </h2>

      <input
        name="name"
        placeholder="Name *"
        value={formData.name}
        onChange={handleChange}
        style={inputStyle}
        onFocus={(e) => (e.target.style.borderColor = "#646cffaa")}
        onBlur={(e) => (e.target.style.borderColor = "#fff")}
      />
      {errors.name && <div style={errorStyle}>{errors.name}</div>}

      <input
        name="price"
        type="number"
        placeholder="Price *"
        value={formData.price}
        onChange={handleChange}
        style={inputStyle}
        onFocus={(e) => (e.target.style.borderColor = "#646cffaa")}
        onBlur={(e) => (e.target.style.borderColor = "#fff")}
      />
      {errors.price && <div style={errorStyle}>{errors.price}</div>}

      <input
        name="category"
        placeholder="Category *"
        value={formData.category}
        onChange={handleChange}
        style={inputStyle}
        onFocus={(e) => (e.target.style.borderColor = "#646cffaa")}
        onBlur={(e) => (e.target.style.borderColor = "#fff")}
      />
      {errors.category && <div style={errorStyle}>{errors.category}</div>}

      <input
        name="stock"
        type="number"
        placeholder="Stock"
        value={formData.stock}
        onChange={handleChange}
        style={inputStyle}
        onFocus={(e) => (e.target.style.borderColor = "#646cffaa")}
        onBlur={(e) => (e.target.style.borderColor = "#fff")}
      />

      <textarea
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
        style={textareaStyle}
        onFocus={(e) => (e.target.style.borderColor = "#646cffaa")}
        onBlur={(e) => (e.target.style.borderColor = "#fff")}
      />

      <button type="submit" style={primaryBtn}>
        {editingProduct ? "Update" : "Add"}
      </button>

      {editingProduct && (
        <button type="button" onClick={onCancel} style={secondaryBtn}>
          Cancel
        </button>
      )}
    </form>
  );
}

export default ProductForm;
