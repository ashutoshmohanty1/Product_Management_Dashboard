
import { useEffect, useState } from 'react';
import axios from 'axios';

import type { Product } from './types/product';

import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from './services/productService';

import './App.css';

// Form data interface
interface ProductForm {
  id: string;
  name: string;
  description: string;
  price: string;
  quantity: string;
}

const initialForm: ProductForm = {
  id: '',
  name: '',
  description: '',
  price: '',
  quantity: '',
};

function App() {
  const [products, setProducts] = useState<Product[]>([]);

  const [formData, setFormData] = useState<ProductForm>(initialForm);

  const [search, setSearch] = useState('');

  const [editId, setEditId] = useState<number | null>(null);

  const [loading, setLoading] = useState(false);

  // Fetch products from backend
  const fetchProducts = async () => {
    try {
      setLoading(true);

      const data = await getProducts();

      setProducts(data);
    } catch (error) {
      console.error('Failed to fetch products:', error);
      alert('Unable to load products from server.');
    } finally {
      setLoading(false);
    }
  };

  // Load products when component mounts
  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle input changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Reset form
  const resetForm = () => {
    setFormData(initialForm);
    setEditId(null);
  };

  // Add or Update product
  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    const product: Product = {
      id: Number(formData.id),
      name: formData.name.trim(),
      description: formData.description.trim(),
      price: Number(formData.price),
      quantity: Number(formData.quantity),
    };

    if (
      !formData.id.trim() ||
      !product.name ||
      !product.description ||
      !Number.isSafeInteger(product.id) ||
      product.id <= 0 ||
      !Number.isFinite(product.price) ||
      product.price <= 0 ||
      !Number.isSafeInteger(product.quantity) ||
      product.quantity < 0
    ) {
      alert('Please enter valid product details.');
      return;
    }

    try {
      if (editId !== null) {
        await updateProduct(editId, product);
        alert('Product updated successfully!');
      } else {
        await addProduct(product);
        alert('Product added successfully!');
      }

      resetForm();

      await fetchProducts();

    } catch (error) {
      console.error('Product operation failed:', error);

      if (axios.isAxiosError(error)) {
        alert(
          error.response?.data?.detail ||
          'Something went wrong. Please try again.'
        );
      } else {
        alert('Unable to complete the operation.');
      }
    }
  };

  // Edit product
  const handleEdit = (product: Product) => {
    setFormData({
      id: String(product.id),
      name: product.name,
      description: product.description,
      price: String(product.price),
      quantity: String(product.quantity),
    });

    setEditId(product.id);

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // Delete product
  const handleDelete = async (id: number) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this product?'
    );

    if (!confirmDelete) return;

    try {
      await deleteProduct(id);

      if (editId === id) {
        resetForm();
      }

      alert('Product deleted successfully!');

      await fetchProducts();

    } catch (error) {
      console.error('Delete failed:', error);

      if (axios.isAxiosError(error)) {
        alert(
          error.response?.data?.detail ||
          'Unable to delete product.'
        );
      } else {
        alert('Something went wrong.');
      }
    }
  };

  // Search products
  const filteredProducts = products.filter((product) => {
    const query = search.toLowerCase();

    return (
      String(product.id).includes(query) ||
      product.name.toLowerCase().includes(query)
    );
  });

  return (
    <div className="container">

      {/* Page Header */}
      <header className="page-header">
        <h1>Product Management Dashboard</h1>
        <p>Manage your products in one place.</p>
      </header>

      {/* Search */}
      <section className="search-section">
        <input
          type="text"
          placeholder="Search by product ID or name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </section>

      {/* Product Form */}
      <section className="form-section">

        <h2>
          {editId !== null ? 'Update Product' : 'Add New Product'}
        </h2>

        <form onSubmit={handleSubmit}>

          <div className="form-grid">

            <div className="form-group">
              <label>Product ID</label>

              <input
                type="number"
                name="id"
                placeholder="Enter product ID"
                value={formData.id}
                onChange={handleChange}
                disabled={editId !== null}
                min="1"
                step="1"
                required
              />
            </div>

            <div className="form-group">
              <label>Product Name</label>

              <input
                type="text"
                name="name"
                placeholder="Enter product name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Price</label>

              <input
                type="number"
                name="price"
                placeholder="Enter price"
                value={formData.price}
                onChange={handleChange}
                min="0.01"
                step="0.01"
                required
              />
            </div>

            <div className="form-group">
              <label>Quantity</label>

              <input
                type="number"
                name="quantity"
                placeholder="Enter quantity"
                value={formData.quantity}
                onChange={handleChange}
                min="0"
                step="1"
                required
              />
            </div>

          </div>

          <div className="form-group description-group">
            <label>Description</label>

            <textarea
              name="description"
              placeholder="Enter product description..."
              value={formData.description}
              onChange={handleChange}
              rows={3}
              required
            />
          </div>

          <div className="form-buttons">

            <button
              type="submit"
              className="primary-btn"
              disabled={loading}
            >
              {editId !== null ? 'Update Product' : 'Add Product'}
            </button>

            {editId !== null && (
              <button
                type="button"
                className="cancel-btn"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}

          </div>

        </form>
      </section>

      {/* Product Table */}
      <section className="table-section">

        <div className="table-header">
          <h2>Product List</h2>
          <span>{filteredProducts.length} Products</span>
        </div>

        <div className="table-wrapper">

          <table>

            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Description</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {loading ? (
                <tr>
                  <td colSpan={6} className="empty-message">
                    Loading products...
                  </td>
                </tr>
              ) : filteredProducts.length > 0 ? (

                filteredProducts.map((product) => (
                  <tr key={product.id}>

                    <td>{product.id}</td>

                    <td>{product.name}</td>

                    <td>{product.description}</td>

                    <td>
                      ₹{product.price.toLocaleString('en-IN')}
                    </td>

                    <td>{product.quantity}</td>

                    <td>
                      <div className="action-buttons">

                        <button
                          className="update-btn"
                          onClick={() => handleEdit(product)}
                        >
                          Update
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(product.id)}
                        >
                          Delete
                        </button>

                      </div>
                    </td>

                  </tr>
                ))

              ) : (

                <tr>
                  <td colSpan={6} className="empty-message">
                    {search
                      ? 'No matching products found.'
                      : 'No products added yet.'}
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

      </section>

    </div>
  );
}

export default App;
