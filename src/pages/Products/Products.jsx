import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Search, 
  Filter,
  Package,
  Save,
  X,
  AlertCircle
} from 'react-feather';
import { Modal, Button, Badge, Alert } from 'react-bootstrap';
import './Products.css';

const Products = () => {
  // State management
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedAgeRange, setSelectedAgeRange] = useState('All');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);

  // Product form state
  const [productForm, setProductForm] = useState({
    name: '',
    category: 'Girl',
    ageRange: '0-1 Years',
    size: 'NB',
    costPrice: '',
    markedPrice: '',
    minPrice: '',
    stock: ''
  });

  // Available options
  const categories = ['Girl', 'Boy'];
  const ageRanges = [
    '0-1 Years', '1-2 Years', '2-3 Years', '3-4 Years', '4-5 Years',
    '5-6 Years', '6-7 Years', '7-8 Years', '8-9 Years', '9-10 Years',
    '10-12 Years', '12-14 Years', '14-15 Years'
  ];
  
  const sizes = {
    '0-1 Years': ['NB', '3M', '6M', '9M', '12M'],
    '1-2 Years': ['1Y', '18M', '2Y'],
    '2-3 Years': ['2Y', '2T', '3Y'],
    '3-4 Years': ['3Y', '3T', '4Y'],
    '4-5 Years': ['4Y', '4T', '5Y'],
    '5-6 Years': ['5Y', '6Y'],
    '6-7 Years': ['6Y', '7Y'],
    '7-8 Years': ['7Y', '8Y'],
    '8-9 Years': ['8Y', '9Y'],
    '9-10 Years': ['9Y', '10Y'],
    '10-12 Years': ['10Y', '11Y', '12Y'],
    '12-14 Years': ['12Y', '13Y', '14Y'],
    '14-15 Years': ['14Y', '15Y']
  };

  // Load products from localStorage on component mount
  useEffect(() => {
    const savedProducts = JSON.parse(localStorage.getItem('products') || '[]');
    if (savedProducts.length === 0) {
      // Add sample products if no products exist
      const sampleProducts = [
        {
          id: 1,
          name: 'Baby Girl Frock Pink',
          category: 'Girl',
          ageRange: '0-1 Years',
          size: '6M',
          costPrice: 300,
          markedPrice: 650,
          minPrice: 400,
          stock: 15,
          createdAt: new Date().toISOString()
        },
        {
          id: 2,
          name: 'Baby Boy Suit Blue',
          category: 'Boy',
          ageRange: '1-2 Years',
          size: '2Y',
          costPrice: 350,
          markedPrice: 700,
          minPrice: 450,
          stock: 12,
          createdAt: new Date().toISOString()
        },
        {
          id: 3,
          name: 'Baby Girl Dress Red',
          category: 'Girl',
          ageRange: '2-3 Years',
          size: '3Y',
          costPrice: 280,
          markedPrice: 600,
          minPrice: 380,
          stock: 8,
          createdAt: new Date().toISOString()
        }
      ];
      setProducts(sampleProducts);
      localStorage.setItem('products', JSON.stringify(sampleProducts));
    } else {
      setProducts(savedProducts);
    }
  }, []);

  // Filter products whenever search term, category, or age range changes
  useEffect(() => {
    let filtered = products;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.ageRange.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.size.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Age range filter
    if (selectedAgeRange !== 'All') {
      filtered = filtered.filter(product => product.ageRange === selectedAgeRange);
    }

    setFilteredProducts(filtered);
  }, [products, searchTerm, selectedCategory, selectedAgeRange]);

  // Reset form when modal opens/closes
  useEffect(() => {
    if (!showProductModal) {
      setEditingProduct(null);
      setProductForm({
        name: '',
        category: 'Girl',
        ageRange: '0-1 Years',
        size: 'NB',
        costPrice: '',
        markedPrice: '',
        minPrice: '',
        stock: ''
      });
    }
  }, [showProductModal]);

  // Update available sizes when age range changes
  useEffect(() => {
    if (productForm.ageRange && sizes[productForm.ageRange]) {
      setProductForm(prev => ({
        ...prev,
        size: sizes[productForm.ageRange][0]
      }));
    }
  }, [productForm.ageRange]);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProductForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Calculate minimum price automatically when cost price changes
  const handleCostPriceChange = (e) => {
    const costPrice = parseFloat(e.target.value) || 0;
    const minPrice = Math.ceil(costPrice * 1.2); // 20% minimum profit
    const markedPrice = Math.ceil(costPrice * 1.8); // 80% markup for bargaining

    setProductForm(prev => ({
      ...prev,
      costPrice: costPrice || '',
      minPrice: minPrice || '',
      markedPrice: markedPrice || ''
    }));
  };

  // Add or Update product
  const saveProduct = () => {
    // Validation
    if (!productForm.name || !productForm.costPrice || !productForm.markedPrice || !productForm.minPrice || !productForm.stock) {
      alert('Please fill all required fields!');
      return;
    }

    if (parseFloat(productForm.minPrice) < parseFloat(productForm.costPrice)) {
      alert('Minimum price cannot be less than cost price!');
      return;
    }

    let updatedProducts;

    if (editingProduct) {
      // Update existing product
      updatedProducts = products.map(product =>
        product.id === editingProduct.id
          ? { ...product, ...productForm }
          : product
      );
    } else {
      // Add new product
      const newProduct = {
        id: Date.now(), // Simple ID generation
        ...productForm,
        costPrice: parseFloat(productForm.costPrice),
        markedPrice: parseFloat(productForm.markedPrice),
        minPrice: parseFloat(productForm.minPrice),
        stock: parseInt(productForm.stock),
        createdAt: new Date().toISOString()
      };
      updatedProducts = [...products, newProduct];
    }

    setProducts(updatedProducts);
    localStorage.setItem('products', JSON.stringify(updatedProducts));
    setShowProductModal(false);
  };

  // Edit product
  const editProduct = (product) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name,
      category: product.category,
      ageRange: product.ageRange,
      size: product.size,
      costPrice: product.costPrice,
      markedPrice: product.markedPrice,
      minPrice: product.minPrice,
      stock: product.stock
    });
    setShowProductModal(true);
  };

  // Delete product
  const deleteProduct = (productId) => {
    const updatedProducts = products.filter(product => product.id !== productId);
    setProducts(updatedProducts);
    localStorage.setItem('products', JSON.stringify(updatedProducts));
    setShowDeleteConfirm(false);
    setProductToDelete(null);
  };

  // Open delete confirmation
  const confirmDelete = (product) => {
    setProductToDelete(product);
    setShowDeleteConfirm(true);
  };

  // Calculate inventory statistics
  const inventoryStats = {
    totalProducts: products.length,
    totalStock: products.reduce((sum, product) => sum + product.stock, 0),
    totalValue: products.reduce((sum, product) => sum + (product.costPrice * product.stock), 0),
    lowStock: products.filter(product => product.stock < 5).length
  };

  return (
    <div className="products-page fade-in">
      {/* Header */}
      <div className="products-header">
        <div className="header-content">
          <div className="header-title">
            <Package size={32} className="header-icon" />
            <div>
              <h1>Inventory Management</h1>
              <p className="header-subtitle">Manage your baby garments inventory</p>
            </div>
          </div>
          <button 
            className="btn btn-primary btn-add-product"
            onClick={() => setShowProductModal(true)}
          >
            <Plus size={20} className="btn-icon" />
            Add New Product
          </button>
        </div>
      </div>

      {/* Inventory Stats */}
      <div className="inventory-stats">
        <div className="stat-card total-products">
          <Package size={24} />
          <div className="stat-info">
            <span className="stat-label">Total Products</span>
            <span className="stat-value">{inventoryStats.totalProducts}</span>
          </div>
        </div>
        <div className="stat-card total-stock">
          <Package size={24} />
          <div className="stat-info">
            <span className="stat-label">Total Stock</span>
            <span className="stat-value">{inventoryStats.totalStock}</span>
          </div>
        </div>
        <div className="stat-card total-value">
          <Package size={24} />
          <div className="stat-info">
            <span className="stat-label">Inventory Value</span>
            <span className="stat-value">{inventoryStats.totalValue} PKR</span>
          </div>
        </div>
        <div className="stat-card low-stock">
          <AlertCircle size={24} />
          <div className="stat-info">
            <span className="stat-label">Low Stock</span>
            <span className="stat-value">{inventoryStats.lowStock}</span>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="filters-section">
        <div className="section-card">
          <div className="filters-header">
            <Filter size={20} className="section-icon" />
            <h3>Filters & Search</h3>
          </div>
          <div className="filters-content">
            <div className="search-filter">
              <div className="search-container">
                <Search size={18} className="search-icon" />
                <input
                  type="text"
                  className="form-control form-control-custom search-input"
                  placeholder="Search products by name, category, age range, or size..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="filter-controls">
              <div className="filter-group">
                <label>Category</label>
                <select 
                  className="form-control form-control-custom"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  <option value="All">All Categories</option>
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
              <div className="filter-group">
                <label>Age Range</label>
                <select 
                  className="form-control form-control-custom"
                  value={selectedAgeRange}
                  onChange={(e) => setSelectedAgeRange(e.target.value)}
                >
                  <option value="All">All Age Ranges</option>
                  {ageRanges.map(ageRange => (
                    <option key={ageRange} value={ageRange}>{ageRange}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Products Table */}
      <div className="products-section">
        <div className="section-card">
          <div className="section-header">
            <Package size={20} className="section-icon" />
            <h3>Products List</h3>
            <Badge bg="primary" className="products-count">
              {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
            </Badge>
          </div>

          <div className="products-content">
            {filteredProducts.length === 0 ? (
              <div className="empty-products">
                <Package size={64} className="empty-icon" />
                <h4>No products found</h4>
                <p>{products.length === 0 ? 'Add your first product to get started' : 'Try adjusting your filters'}</p>
                {products.length === 0 && (
                  <button 
                    className="btn btn-primary btn-lg"
                    onClick={() => setShowProductModal(true)}
                  >
                    <Plus size={20} className="btn-icon" />
                    Add First Product
                  </button>
                )}
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table products-table">
                  <thead>
                    <tr>
                      <th>Product Name</th>
                      <th>Category</th>
                      <th>Age Range</th>
                      <th>Size</th>
                      <th>Cost Price</th>
                      <th>Marked Price</th>
                      <th>Min Price</th>
                      <th>Stock</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map((product) => (
                      <tr key={product.id} className={product.stock < 5 ? 'low-stock-row' : ''}>
                        <td>
                          <div className="product-name-cell">
                            <strong>{product.name}</strong>
                            <small className="text-muted">ID: {product.id}</small>
                          </div>
                        </td>
                        <td>
                          <Badge bg={product.category === 'Boy' ? 'primary' : 'pink'} className="category-badge">
                            {product.category}
                          </Badge>
                        </td>
                        <td>{product.ageRange}</td>
                        <td>
                          <Badge bg="secondary" className="size-badge">
                            {product.size}
                          </Badge>
                        </td>
                        <td>
                          <span className="cost-price">{product.costPrice} PKR</span>
                        </td>
                        <td>
                          <span className="marked-price">{product.markedPrice} PKR</span>
                        </td>
                        <td>
                          <span className="min-price">{product.minPrice} PKR</span>
                        </td>
                        <td>
                          <span className={`stock-amount ${product.stock < 5 ? 'low-stock' : product.stock < 10 ? 'medium-stock' : 'high-stock'}`}>
                            {product.stock}
                          </span>
                        </td>
                        <td>
                          {product.stock === 0 ? (
                            <Badge bg="danger">Out of Stock</Badge>
                          ) : product.stock < 5 ? (
                            <Badge bg="warning">Low Stock</Badge>
                          ) : (
                            <Badge bg="success">In Stock</Badge>
                          )}
                        </td>
                        <td>
                          <div className="action-buttons">
                            <button
                              className="btn btn-outline-primary btn-sm"
                              onClick={() => editProduct(product)}
                            >
                              <Edit size={14} />
                            </button>
                            <button
                              className="btn btn-outline-danger btn-sm"
                              onClick={() => confirmDelete(product)}
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add/Edit Product Modal */}
      <Modal 
        show={showProductModal} 
        onHide={() => setShowProductModal(false)}
        size="lg"
        centered
        className="product-modal"
      >
        <Modal.Header closeButton>
          <div className="modal-title-section">
            <Package size={24} className="modal-title-icon" />
            <div>
              <Modal.Title>{editingProduct ? 'Edit Product' : 'Add New Product'}</Modal.Title>
              <p className="modal-subtitle">{editingProduct ? 'Update product details' : 'Add a new product to inventory'}</p>
            </div>
          </div>
        </Modal.Header>
        <Modal.Body>
          <div className="product-form">
            <div className="form-row">
              <div className="form-group">
                <label>Product Name *</label>
                <input
                  type="text"
                  name="name"
                  className="form-control form-control-custom"
                  placeholder="e.g., Baby Girl Frock Pink"
                  value={productForm.name}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Category *</label>
                <select
                  name="category"
                  className="form-control form-control-custom"
                  value={productForm.category}
                  onChange={handleInputChange}
                >
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Age Range *</label>
                <select
                  name="ageRange"
                  className="form-control form-control-custom"
                  value={productForm.ageRange}
                  onChange={handleInputChange}
                >
                  {ageRanges.map(ageRange => (
                    <option key={ageRange} value={ageRange}>{ageRange}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Size *</label>
                <select
                  name="size"
                  className="form-control form-control-custom"
                  value={productForm.size}
                  onChange={handleInputChange}
                >
                  {sizes[productForm.ageRange]?.map(size => (
                    <option key={size} value={size}>{size}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Cost Price (PKR) *</label>
                <input
                  type="number"
                  name="costPrice"
                  className="form-control form-control-custom"
                  placeholder="300"
                  value={productForm.costPrice}
                  onChange={handleCostPriceChange}
                />
              </div>
              <div className="form-group">
                <label>Marked Price (PKR) *</label>
                <input
                  type="number"
                  name="markedPrice"
                  className="form-control form-control-custom"
                  placeholder="650"
                  value={productForm.markedPrice}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label>Minimum Price (PKR) *</label>
                <input
                  type="number"
                  name="minPrice"
                  className="form-control form-control-custom"
                  placeholder="400"
                  value={productForm.minPrice}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Stock Quantity *</label>
                <input
                  type="number"
                  name="stock"
                  className="form-control form-control-custom"
                  placeholder="15"
                  value={productForm.stock}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            {productForm.costPrice && productForm.markedPrice && (
              <div className="price-summary">
                <h6>Price Summary</h6>
                <div className="summary-grid">
                  <div className="summary-item">
                    <span>Cost Price:</span>
                    <span>{productForm.costPrice} PKR</span>
                  </div>
                  <div className="summary-item">
                    <span>Marked Price:</span>
                    <span>{productForm.markedPrice} PKR</span>
                  </div>
                  <div className="summary-item">
                    <span>Minimum Price:</span>
                    <span>{productForm.minPrice} PKR</span>
                  </div>
                  <div className="summary-item profit">
                    <span>Potential Profit:</span>
                    <span>{productForm.markedPrice - productForm.costPrice} PKR</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowProductModal(false)}>
            <X size={16} className="me-2" />
            Cancel
          </Button>
          <Button variant="primary" onClick={saveProduct}>
            <Save size={16} className="me-2" />
            {editingProduct ? 'Update Product' : 'Add Product'}
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal 
        show={showDeleteConfirm} 
        onHide={() => setShowDeleteConfirm(false)}
        centered
        className="delete-modal"
      >
        <Modal.Header closeButton>
          <Modal.Title>
            <AlertCircle size={20} className="me-2 text-danger" />
            Confirm Delete
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Alert variant="danger">
            <strong>Are you sure you want to delete this product?</strong>
            <br />
            {productToDelete && (
              <>
                <strong>Product:</strong> {productToDelete.name}
                <br />
                <strong>Category:</strong> {productToDelete.category} • {productToDelete.ageRange} • {productToDelete.size}
              </>
            )}
            <br />
            <br />
            This action cannot be undone.
          </Alert>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteConfirm(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={() => deleteProduct(productToDelete?.id)}>
            <Trash2 size={16} className="me-2" />
            Delete Product
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Products;