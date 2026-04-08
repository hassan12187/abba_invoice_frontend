import React, { useState, useEffect, useRef } from 'react';
import { 
  Plus, 
  Minus, 
  Trash2, 
  Printer, 
  ShoppingCart,
  Search,
  User,
  Edit,
  Save,
  X,
  Package,
  Clock
} from 'react-feather';
import { Modal, Button, Alert, Badge } from 'react-bootstrap';
import { useReactToPrint } from 'react-to-print';
import './Sales.css';

const Sales = () => {
  // State management
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);
  const [recentSales, setRecentSales] = useState([]);
  const [showProductModal, setShowProductModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [customerInfo, setCustomerInfo] = useState({
    name: 'Walk-in Customer',
    phone: 'N/A'
  });
  const [editingPriceId, setEditingPriceId] = useState(null);
  const [editingPrice, setEditingPrice] = useState('');
  const [showInvoice, setShowInvoice] = useState(false);
  const [currentInvoice, setCurrentInvoice] = useState(null);
  const [selectedProducts, setSelectedProducts] = useState([]);

  // Ref for printing
  const invoiceRef = useRef();

  // Sample products data
  useEffect(() => {
    const sampleProducts = [
      {
        id: 1,
        name: 'Baby Girl Frock Pink',
        category: 'Girl',
        ageRange: '0-1 Years',
        costPrice: 300,
        markedPrice: 650,
        minPrice: 400,
        stock: 15,
        barcode: 'BG001'
      },
      {
        id: 2,
        name: 'Baby Boy Suit Blue',
        category: 'Boy', 
        ageRange: '1-2 Years',
        costPrice: 350,
        markedPrice: 700,
        minPrice: 450,
        stock: 12,
        barcode: 'BB001'
      },
      {
        id: 3,
        name: 'Baby Girl Dress Red',
        category: 'Girl',
        ageRange: '2-3 Years', 
        costPrice: 280,
        markedPrice: 600,
        minPrice: 380,
        stock: 8,
        barcode: 'BG002'
      },
      {
        id: 4,
        name: 'Baby Boy Shirt Pant Set',
        category: 'Boy',
        ageRange: '3-4 Years',
        costPrice: 400,
        markedPrice: 800,
        minPrice: 500,
        stock: 10,
        barcode: 'BB002'
      }
    ];
    setProducts(sampleProducts);

    // Load recent sales from localStorage
    const savedInvoices = JSON.parse(localStorage.getItem('invoices') || '[]');
    setRecentSales(savedInvoices.slice(-5).reverse());
  }, []);

  // Filter products based on search
  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.ageRange.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.barcode.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Toggle product selection for multiple products
  const toggleProductSelection = (product) => {
    setSelectedProducts(prev => {
      const isSelected = prev.find(p => p.id === product.id);
      if (isSelected) {
        return prev.filter(p => p.id !== product.id);
      } else {
        return [...prev, product];
      }
    });
  };

  // Add selected products to cart
  const addSelectedToCart = () => {
    if (selectedProducts.length === 0) {
      alert('Please select at least one product!');
      return;
    }

    selectedProducts.forEach(product => {
      const existingItem = cart.find(item => item.id === product.id);
      
      if (existingItem) {
        setCart(cart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ));
      } else {
        setCart([...cart, {
          ...product,
          quantity: 1,
          sellingPrice: product.markedPrice
        }]);
      }
    });

    setSelectedProducts([]);
    setShowProductModal(false);
    setSearchTerm('');
  };

  // Add single product to cart (for direct add)
  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, {
        ...product,
        quantity: 1,
        sellingPrice: product.markedPrice
      }]);
    }
  };

  // Update quantity
  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(id);
      return;
    }
    
    setCart(cart.map(item =>
      item.id === id
        ? { ...item, quantity: newQuantity }
        : item
    ));
  };

  // Remove item from cart
  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
    setEditingPriceId(null);
  };

  // Start editing price
  const startEditingPrice = (id, currentPrice) => {
    setEditingPriceId(id);
    setEditingPrice(currentPrice.toString());
  };

  // Save edited price
  const saveEditedPrice = (id) => {
    const item = cart.find(item => item.id === id);
    if (!item) return;

    const newPrice = parseFloat(editingPrice);
    if (isNaN(newPrice) || newPrice < item.minPrice) {
      alert(`Price must be at least ${item.minPrice} PKR`);
      return;
    }

    setCart(cart.map(item =>
      item.id === id
        ? { ...item, sellingPrice: newPrice }
        : item
    ));
    setEditingPriceId(null);
    setEditingPrice('');
  };

  // Cancel editing price
  const cancelEditingPrice = () => {
    setEditingPriceId(null);
    setEditingPrice('');
  };

  // Calculate totals
  const calculateTotals = () => {
    const subtotal = cart.reduce((sum, item) => sum + (item.sellingPrice * item.quantity), 0);
    const totalCost = cart.reduce((sum, item) => sum + (item.costPrice * item.quantity), 0);
    const totalProfit = subtotal - totalCost;
    const totalDiscount = cart.reduce((sum, item) => sum + ((item.markedPrice - item.sellingPrice) * item.quantity), 0);
    
    return {
      subtotal,
      totalCost,
      totalProfit,
      totalDiscount,
      totalItems: cart.reduce((sum, item) => sum + item.quantity, 0)
    };
  };

  const { subtotal, totalCost, totalProfit, totalDiscount, totalItems } = calculateTotals();

  // Generate invoice
  const generateInvoice = () => {
    if (cart.length === 0) {
      alert('Please add items to cart first!');
      return;
    }

    const invoice = {
      id: `INV-${Date.now()}`,
      date: new Date().toLocaleString('en-PK'),
      customer: customerInfo,
      items: cart.map(item => ({
        ...item,
        total: item.sellingPrice * item.quantity,
        profit: (item.sellingPrice - item.costPrice) * item.quantity
      })),
      totals: calculateTotals()
    };

    // Save to localStorage
    const existingInvoices = JSON.parse(localStorage.getItem('invoices') || '[]');
    const updatedInvoices = [...existingInvoices, invoice];
    localStorage.setItem('invoices', JSON.stringify(updatedInvoices));

    // Update recent sales
    setRecentSales(updatedInvoices.slice(-5).reverse());

    setCurrentInvoice(invoice);
    setShowInvoice(true);
  };

  // Print invoice
  const handlePrint = useReactToPrint({
    content: () => invoiceRef.current,
    documentTitle: `Invoice-${currentInvoice?.id}`,
    onAfterPrint: () => {
      setCart([]);
      setCustomerInfo({ name: 'Walk-in Customer', phone: 'N/A' });
      setShowInvoice(false);
    }
  });

  // Format date for display
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-PK', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="sales-page fade-in">
      {/* Header */}
      <div className="sales-header">
        <div className="header-content">
          <div className="header-title">
            <ShoppingCart size={32} className="header-icon" />
            <div>
              <h1>Sales & Billing</h1>
              <p className="header-subtitle">Manage your sales and generate invoices</p>
            </div>
          </div>
          <div className="header-actions">
            <button 
              className="btn btn-primary btn-add-products"
              onClick={() => setShowProductModal(true)}
            >
              <Plus size={20} className="btn-icon" />
              Add Products
            </button>
            <button 
              className="btn btn-success btn-generate-invoice"
              onClick={generateInvoice}
              disabled={cart.length === 0}
            >
              <Printer size={20} className="btn-icon" />
              Generate Invoice
            </button>
          </div>
        </div>
      </div>

      {/* Customer Information */}
      <div className="customer-section">
        <div className="section-card">
          <div className="section-header">
            <User size={20} className="section-icon" />
            <h3>Customer Information</h3>
          </div>
          <div className="customer-fields">
            <div className="field-group">
              <label>Customer Name</label>
              <input
                type="text"
                className="form-control form-control-custom"
                placeholder="Walk-in Customer"
                value={customerInfo.name}
                onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})}
              />
            </div>
            <div className="field-group">
              <label>Phone Number (Optional)</label>
              <input
                type="text"
                className="form-control form-control-custom"
                placeholder="N/A"
                value={customerInfo.phone}
                onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Cart Summary */}
      {cart.length > 0 && (
        <div className="cart-summary-cards">
          <div className="summary-card total-sales">
            <Package size={24} />
            <div className="summary-info">
              <span className="summary-label">Total Items</span>
              <span className="summary-value">{totalItems}</span>
            </div>
          </div>
          <div className="summary-card total-amount">
            <ShoppingCart size={24} />
            <div className="summary-info">
              <span className="summary-label">Total Amount</span>
              <span className="summary-value">{subtotal} PKR</span>
            </div>
          </div>
          <div className="summary-card total-profit">
            <TrendingUp size={24} />
            <div className="summary-info">
              <span className="summary-label">Total Profit</span>
              <span className="summary-value">{totalProfit} PKR</span>
            </div>
          </div>
          <div className="summary-card total-discount">
            <Tag size={24} />
            <div className="summary-info">
              <span className="summary-label">Total Discount</span>
              <span className="summary-value">{totalDiscount} PKR</span>
            </div>
          </div>
        </div>
      )}

      {/* Cart Items */}
      <div className="cart-section">
        <div className="section-card">
          <div className="section-header">
            <ShoppingCart size={20} className="section-icon" />
            <h3>Current Sale</h3>
            {cart.length > 0 && (
              <Badge bg="primary" className="cart-badge">
                {totalItems} item{totalItems !== 1 ? 's' : ''}
              </Badge>
            )}
          </div>
          
          <div className="cart-content">
            {cart.length === 0 ? (
              <div className="empty-cart">
                <ShoppingCart size={64} className="empty-icon" />
                <h4>Your cart is empty</h4>
                <p>Add products to start a new sale</p>
                <button 
                  className="btn btn-primary btn-lg"
                  onClick={() => setShowProductModal(true)}
                >
                  <Plus size={20} className="btn-icon" />
                  Add Products
                </button>
              </div>
            ) : (
              <div className="cart-items">
                {cart.map((item) => (
                  <div key={item.id} className="cart-item">
                    <div className="item-info">
                      <div className="item-main">
                        <h5 className="item-name">{item.name}</h5>
                        <div className="item-details">
                          <Badge bg={item.category === 'Boy' ? 'primary' : 'pink'} className="category-badge">
                            {item.category}
                          </Badge>
                          <Badge bg="secondary" className="age-badge">
                            {item.ageRange}
                          </Badge>
                          <span className="barcode">#{item.barcode}</span>
                        </div>
                      </div>
                    </div>

                    <div className="item-prices">
                      <div className="price-row">
                        <span className="price-label">Cost:</span>
                        <span className="cost-price">{item.costPrice} PKR</span>
                      </div>
                      <div className="price-row">
                        <span className="price-label">Marked:</span>
                        <span className="marked-price">{item.markedPrice} PKR</span>
                      </div>
                      <div className="price-row">
                        <span className="price-label">Min:</span>
                        <span className="min-price">{item.minPrice} PKR</span>
                      </div>
                    </div>

                    <div className="item-controls">
                      <div className="quantity-section">
                        <label>Quantity</label>
                        <div className="quantity-controls">
                          <button
                            className="btn btn-outline-secondary btn-sm"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            <Minus size={14} />
                          </button>
                          <span className="quantity-display">{item.quantity}</span>
                          <button
                            className="btn btn-outline-secondary btn-sm"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>

                      <div className="selling-price-section">
                        <label>Selling Price</label>
                        {editingPriceId === item.id ? (
                          <div className="price-edit-controls">
                            <input
                              type="number"
                              className="form-control form-control-sm price-input"
                              value={editingPrice}
                              onChange={(e) => setEditingPrice(e.target.value)}
                              min={item.minPrice}
                              max={item.markedPrice}
                              autoFocus
                            />
                            <div className="edit-buttons">
                              <button
                                className="btn btn-success btn-sm"
                                onClick={() => saveEditedPrice(item.id)}
                              >
                                <Save size={12} />
                              </button>
                              <button
                                className="btn btn-secondary btn-sm"
                                onClick={cancelEditingPrice}
                              >
                                <X size={12} />
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="price-display-controls">
                            <span className="selling-price">{item.sellingPrice} PKR</span>
                            <button
                              className="btn btn-outline-primary btn-sm"
                              onClick={() => startEditingPrice(item.id, item.sellingPrice)}
                            >
                              <Edit size={12} />
                            </button>
                          </div>
                        )}
                      </div>

                      <div className="item-total">
                        <label>Total</label>
                        <span className="total-amount">{item.sellingPrice * item.quantity} PKR</span>
                      </div>

                      <div className="item-actions">
                        <button
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => removeFromCart(item.id)}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Recent Sales Section */}
      <div className="recent-sales-section">
        <div className="section-card">
          <div className="section-header">
            <Clock size={20} className="section-icon" />
            <h3>Recent Sales</h3>
            {recentSales.length > 0 && (
              <Badge bg="success" className="cart-badge">
                {recentSales.length} sale{recentSales.length !== 1 ? 's' : ''}
              </Badge>
            )}
          </div>
          
          <div className="recent-sales-content">
            {recentSales.length === 0 ? (
              <div className="empty-recent-sales">
                <Clock size={64} className="empty-recent-icon" />
                <h4>No recent sales</h4>
                <p>Complete your first sale to see history here</p>
              </div>
            ) : (
              <div className="recent-sales-list">
                {recentSales.map((sale, index) => (
                  <div key={sale.id} className="recent-sale-item">
                    <div className="sale-icon">
                      <ShoppingCart size={18} />
                    </div>
                    <div className="sale-info">
                      <div className="sale-customer">
                        {sale.customer.name}
                      </div>
                      <div className="sale-details">
                        <span>{sale.totals.totalItems} items</span>
                        <span>•</span>
                        <span>Profit: {sale.totals.totalProfit} PKR</span>
                      </div>
                    </div>
                    <div className="sale-amount">
                      {sale.totals.subtotal} PKR
                    </div>
                    <div className="sale-date">
                      {formatDate(sale.date)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Product Selection Modal */}
      <Modal 
        show={showProductModal} 
        onHide={() => {
          setShowProductModal(false);
          setSelectedProducts([]);
          setSearchTerm('');
        }}
        size="xl"
        centered
        className="products-modal"
      >
        <Modal.Header closeButton>
          <div className="modal-title-section">
            <Package size={24} className="modal-title-icon" />
            <div>
              <Modal.Title>Select Products</Modal.Title>
              <p className="modal-subtitle">
                {selectedProducts.length > 0 
                  ? `${selectedProducts.length} product${selectedProducts.length !== 1 ? 's' : ''} selected` 
                  : 'Choose products to add to cart'
                }
              </p>
            </div>
          </div>
        </Modal.Header>
        <Modal.Body>
          {/* Search Bar */}
          <div className="search-section">
            <div className="search-container">
              <Search size={20} className="search-icon" />
              <input
                type="text"
                className="form-control form-control-custom search-input"
                placeholder="Search products by name, category, age range, or barcode..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                autoFocus
              />
            </div>
          </div>

          {/* Selected Products Count */}
          {selectedProducts.length > 0 && (
            <div className="selected-products-info">
              <Badge bg="primary" className="selected-count">
                {selectedProducts.length} selected
              </Badge>
              <button 
                className="btn btn-success btn-sm"
                onClick={addSelectedToCart}
              >
                <Plus size={14} className="me-1" />
                Add Selected to Cart
              </button>
            </div>
          )}

          {/* Products Grid */}
          <div className="products-grid-section">
            <div className="products-grid">
              {filteredProducts.map(product => {
                const isSelected = selectedProducts.find(p => p.id === product.id);
                return (
                  <div 
                    key={product.id} 
                    className={`product-card ${isSelected ? 'selected' : ''}`}
                    onClick={() => toggleProductSelection(product)}
                  >
                    <div className="product-header">
                      <h6 className="product-name">{product.name}</h6>
                      <Badge bg="light" text="dark" className="barcode-badge">
                        #{product.barcode}
                      </Badge>
                    </div>
                    
                    <div className="product-details">
                      <div className="detail-row">
                        <Badge bg={product.category === 'Boy' ? 'primary' : 'pink'} className="category-badge">
                          {product.category}
                        </Badge>
                        <Badge bg="secondary" className="age-badge">
                          {product.ageRange}
                        </Badge>
                      </div>
                      
                      <div className="price-details">
                        <div className="price-row">
                          <span>Cost:</span>
                          <span className="cost">{product.costPrice} PKR</span>
                        </div>
                        <div className="price-row">
                          <span>Marked:</span>
                          <span className="marked">{product.markedPrice} PKR</span>
                        </div>
                        <div className="price-row">
                          <span>Min Sell:</span>
                          <span className="min">{product.minPrice} PKR</span>
                        </div>
                      </div>
                      
                      <div className="stock-info">
                        <span className={`stock-status ${product.stock > 5 ? 'in-stock' : 'low-stock'}`}>
                          {product.stock > 5 ? 'In Stock' : 'Low Stock'} • {product.stock} units
                        </span>
                      </div>
                    </div>
                    
                    <div className="product-actions">
                      <button
                        className={`btn btn-sm ${isSelected ? 'btn-danger' : 'btn-primary'}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (isSelected) {
                            toggleProductSelection(product);
                          } else {
                            addToCart(product);
                            setShowProductModal(false);
                            setSearchTerm('');
                          }
                        }}
                      >
                        {isSelected ? (
                          <X size={14} className="me-1" />
                        ) : (
                          <Plus size={14} className="me-1" />
                        )}
                        {isSelected ? 'Remove' : 'Quick Add'}
                      </button>
                    </div>

                    {isSelected && (
                      <div className="selected-overlay">
                        <div className="selected-check">
                          ✓
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {filteredProducts.length === 0 && (
              <div className="no-products-found">
                <Search size={48} className="no-products-icon" />
                <h5>No products found</h5>
                <p>Try adjusting your search terms</p>
              </div>
            )}
          </div>
        </Modal.Body>
        <Modal.Footer>
          <div className="modal-footer-actions">
            <span className="selected-text">
              {selectedProducts.length} product{selectedProducts.length !== 1 ? 's' : ''} selected
            </span>
            <div className="footer-buttons">
              <Button 
                variant="secondary" 
                onClick={() => {
                  setShowProductModal(false);
                  setSelectedProducts([]);
                  setSearchTerm('');
                }}
              >
                Cancel
              </Button>
              <Button 
                variant="primary" 
                onClick={addSelectedToCart}
                disabled={selectedProducts.length === 0}
              >
                <Plus size={16} className="me-2" />
                Add Selected ({selectedProducts.length})
              </Button>
            </div>
          </div>
        </Modal.Footer>
      </Modal>

      {/* Invoice Preview Modal */}
      <Modal 
        show={showInvoice} 
        onHide={() => setShowInvoice(false)}
        size="lg"
        centered
        className="invoice-modal"
      >
        <Modal.Header closeButton>
          <Modal.Title>
            <Printer size={20} className="me-2" />
            Invoice Preview
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="invoice-preview" ref={invoiceRef}>
            <div className="invoice-header">
              <div className="invoice-shop-info">
                <h2>Junaid Garments</h2>
                <p>Baby Garments (0-15 Years)</p>
                <p>Local Market, Pakistan</p>
              </div>
              <div className="invoice-meta">
                <h3>INVOICE</h3>
                <p><strong>Invoice #:</strong> {currentInvoice?.id}</p>
                <p><strong>Date:</strong> {currentInvoice?.date}</p>
              </div>
            </div>

            <div className="invoice-customer">
              <p><strong>Customer:</strong> {currentInvoice?.customer.name}</p>
              <p><strong>Phone:</strong> {currentInvoice?.customer.phone}</p>
            </div>

            <table className="invoice-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Product</th>
                  <th>Qty</th>
                  <th>Price</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {currentInvoice?.items.map((item, index) => (
                  <tr key={item.id}>
                    <td>{index + 1}</td>
                    <td>
                      <div>
                        <strong>{item.name}</strong>
                        <br />
                        <small>{item.category} • {item.ageRange}</small>
                      </div>
                    </td>
                    <td>{item.quantity}</td>
                    <td>{item.sellingPrice} PKR</td>
                    <td>{item.total} PKR</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan="4" className="text-end"><strong>Subtotal:</strong></td>
                  <td><strong>{currentInvoice?.totals.subtotal} PKR</strong></td>
                </tr>
                <tr>
                  <td colSpan="4" className="text-end"><strong>Total Items:</strong></td>
                  <td><strong>{currentInvoice?.totals.totalItems}</strong></td>
                </tr>
                <tr className="total-row">
                  <td colSpan="4" className="text-end"><strong>GRAND TOTAL:</strong></td>
                  <td><strong>{currentInvoice?.totals.subtotal} PKR</strong></td>
                </tr>
              </tfoot>
            </table>

            <div className="invoice-footer">
              <p>Thank you for your business!</p>
              <p><strong>Junaid Garments</strong> - Quality Baby Garments</p>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowInvoice(false)}>
            Cancel
          </Button>
          <Button variant="success" onClick={handlePrint}>
            <Printer size={16} className="me-2" />
            Print Invoice
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

// Missing icons components
const TrendingUp = ({ size, className }) => (
  <svg width={size} height={size} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
    <polyline points="17 6 23 6 23 12"></polyline>
  </svg>
);

const Tag = ({ size, className }) => (
  <svg width={size} height={size} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
    <line x1="7" y1="7" x2="7.01" y2="7"></line>
  </svg>
);

// const Clock = ({ size, className }) => (
//   <svg width={size} height={size} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//     <circle cx="12" cy="12" r="10"></circle>
//     <polyline points="12 6 12 12 16 14"></polyline>
//   </svg>
// );

export default Sales;