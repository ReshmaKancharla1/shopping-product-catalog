
import React, { useEffect, useState } from "react";
import "./App.css";

const categoryData = {
  Electronics: [
    "Laptop",
    "Mobile",
    "Television",
    "Headphones",
    "Camera",
    "Tablet",
    "Speakers",
    "Smartwatch"
  ],
  Fashion: [
    "Men's Clothing",
    "Women's Clothing",
    "Kids' Clothing",
    "Shoes",
    "Bags",
    "Watches"
  ],
  "Home Appliances": [
    "Refrigerator",
    "Washing Machine",
    "Air Conditioner",
    "Microwave Oven",
    "Mixer",
    "Vacuum Cleaner"
  ],
  "Home & Furniture": [
    "Sofa",
    "Bed",
    "Table",
    "Chair",
    "Wardrobe",
    "Bookshelf"
  ],
  "Books & Stationery": [
    "Textbooks",
    "Novels",
    "Notebooks",
    "Pens",
    "Office Supplies"
  ],
  "Sports & Fitness": [
    "Cricket Equipment",
    "Football",
    "Badminton",
    "Gym Equipment",
    "Yoga Mat",
    "Bicycle"
  ],
  "Toys & Games": [
    "Educational Toys",
    "Board Games",
    "Puzzles",
    "Remote-Control Toys",
    "Dolls"
  ]
};

function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [subCategory, setSubCategory] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const apiUrl = "http://localhost:9990/product";

  const loadProducts = async () => {
    try {
      const response = await fetch(`${apiUrl}/getProducts`);

      if (!response.ok) {
        throw new Error("Unable to load products");
      }

      const data = await response.json();
      setProducts(data);
      setError("");
    } catch (err) {
      setError("Unable to load products. Check your backend.");
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const clearForm = () => {
    setName("");
    setPrice("");
    setCategory("");
    setSubCategory("");
    setEditId(null);
  };

  const handleCategoryChange = (e) => {
    setCategory(e.target.value);
    setSubCategory("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    const product = {
      name: name.trim(),
      price: Number(price),
      category,
      subCategory
    };

    try {
      const url =
        editId === null
          ? `${apiUrl}/create`
          : `${apiUrl}/update/${editId}`;

      const response = await fetch(url, {
        method: editId === null ? "POST" : "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(product)
      });

      if (!response.ok) {
        throw new Error(
          editId === null
            ? "Failed to add product"
            : "Failed to update product"
        );
      }

      setMessage(
        editId === null
          ? "Product added successfully!"
          : "Product updated successfully!"
      );

      clearForm();
      await loadProducts();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (product) => {
    setEditId(product.id);
    setName(product.name);
    setPrice(String(product.price));
    setCategory(product.category || "");
    setSubCategory(product.subCategory || "");
    setMessage("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) {
      return;
    }

    setMessage("");
    setError("");

    try {
      const response = await fetch(`${apiUrl}/delete/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Failed to delete product");
      }

      if (editId === id) {
        clearForm();
      }

      setMessage("Product deleted successfully!");
      await loadProducts();
    } catch (err) {
      setError(err.message);
    }
  };

  const filteredProducts = products.filter((product) => {
    const search = searchTerm.trim().toLowerCase();

    const matchesSearch =
      (product.name || "").toLowerCase().includes(search) ||
      (product.category || "").toLowerCase().includes(search) ||
      (product.subCategory || "").toLowerCase().includes(search);

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const totalProducts = products.length;

  const totalInventoryValue = products.reduce(
    (total, product) => total + Number(product.price || 0),
    0
  );

  const totalCategories = new Set(
    products
      .map((product) => product.category?.trim().toLowerCase())
      .filter(Boolean)
  ).size;

  return (
    <div className="app-container">
      <header className="page-header">
        <h1>Shopping Product Catalog</h1>
        <p>Manage your products in one place.</p>
      </header>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <p className="dashboard-label">Total Products</p>
          <h2>{totalProducts}</h2>
          <span className="dashboard-note">Products in catalog</span>
        </div>

        <div className="dashboard-card">
          <p className="dashboard-label">Total Inventory Value</p>
          <h2>
            ₹
            {totalInventoryValue.toLocaleString("en-IN", {
              maximumFractionDigits: 2
            })}
          </h2>
          <span className="dashboard-note">
            Sum of listed product prices
          </span>
        </div>

        <div className="dashboard-card">
          <p className="dashboard-label">Total Categories</p>
          <h2>{totalCategories}</h2>
          <span className="dashboard-note">
            Unique main categories
          </span>
        </div>
      </div>

      <section className="card">
        <h2>{editId === null ? "Add New Product" : "Update Product"}</h2>

        <form className="product-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="product-name">Product Name</label>
            <input
              id="product-name"
              type="text"
              placeholder="Enter product name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="product-price">Price (₹)</label>
            <input
              id="product-price"
              type="number"
              placeholder="Enter price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              min="0.01"
              step="0.01"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="product-category">Main Category</label>
            <select
              id="product-category"
              value={category}
              onChange={handleCategoryChange}
              required
            >
              <option value="">Select Main Category</option>

              {Object.keys(categoryData).map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="product-subcategory">Subcategory</label>
            <select
              id="product-subcategory"
              value={subCategory}
              onChange={(e) => setSubCategory(e.target.value)}
              disabled={!category}
              required
            >
              <option value="">Select Subcategory</option>

              {(categoryData[category] || []).map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            {!category && (
              <small>Please select a main category first.</small>
            )}
          </div>

          <div className="form-actions">
            <button className="btn btn-primary" type="submit">
              {editId === null ? "Add Product" : "Update Product"}
            </button>

            {editId !== null && (
              <button
                className="btn btn-secondary"
                type="button"
                onClick={clearForm}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      {message && (
        <div className="status-message status-success" role="status">
          {message}
        </div>
      )}

      {error && (
        <div className="status-message status-error" role="alert">
          {error}
        </div>
      )}

      <section className="card">
        <div className="product-section-header">
          <h2>Product List ({filteredProducts.length})</h2>

          <div className="product-filters">
            <select
              className="category-filter"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Filter products by category"
            >
              <option value="All">All Categories</option>

              {Object.keys(categoryData).map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <input
              className="search-input"
              type="text"
              placeholder="Search by name or category..."
              aria-label="Search products"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="table-wrapper">
          <table className="product-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Price</th>
                <th>Main Category</th>
                <th>Subcategory</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.length === 0 ? (
                <tr>
                  <td className="empty-state" colSpan="6">
                    No products found.
                  </td>
                </tr>
              ) : (
                filteredProducts.map((product) => (
                  <tr key={product.id}>
                    <td className="product-id">{product.id}</td>
                    <td className="product-name">{product.name}</td>

                    <td className="product-price">
                      ₹
                      {Number(product.price).toLocaleString("en-IN", {
                        maximumFractionDigits: 2
                      })}
                    </td>

                    <td>
                      <span className="category-badge">
                        {product.category}
                      </span>
                    </td>

                    <td>
                      <span className="category-badge">
                        {product.subCategory || "—"}
                      </span>
                    </td>

                    <td>
                      <div className="action-buttons">
                        <button
                          className="btn btn-edit"
                          type="button"
                          onClick={() => handleEdit(product)}
                        >
                          Edit
                        </button>

                        <button
                          className="btn btn-delete"
                          type="button"
                          onClick={() => handleDelete(product.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default App;
