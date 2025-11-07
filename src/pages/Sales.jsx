import { useState, useEffect } from 'react';
import { getSales, saveSales, getCustomers, getItems, getVendors, getTeams } from '../utils/storage';
import { calculateTotal } from '../utils/calculations';

function Sales() {
  const [sales, setSales] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [items, setItems] = useState([]);
  const [teams, setTeams] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    orderNo: '',
    challanNo: '',
    vendor: '',
    customer: '',
    teamName: '',
    item: '',
    quantity: '',
    rate: '',
    totalAmount: '',
    freight: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setSales(getSales());
    setCustomers(getCustomers());
    setVendors(getVendors());
    setItems(getItems());
    setTeams(getTeams());
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => {
      const updated = { ...prev, [name]: value };

      // Auto-calculate total when quantity, rate, or freight changes
      if (name === 'quantity' || name === 'rate' || name === 'freight') {
        updated.totalAmount = calculateTotal(
          name === 'quantity' ? value : updated.quantity,
          name === 'rate' ? value : updated.rate,
          name === 'freight' ? value : updated.freight
        );
      }

      return updated;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const salesData = getSales();

    if (editingId !== null) {
      // Update existing sale
      const updatedSales = salesData.map(sale =>
        sale.id === editingId ? { ...formData, id: editingId } : sale
      );
      saveSales(updatedSales);
      setEditingId(null);
    } else {
      // Add new sale
      const newSale = {
        ...formData,
        id: Date.now()
      };
      saveSales([...salesData, newSale]);
    }

    resetForm();
    loadData();
  };

  const handleEdit = (sale) => {
    setFormData(sale);
    setEditingId(sale.id);
  };

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this sale?')) {
      const salesData = getSales();
      const updatedSales = salesData.filter(sale => sale.id !== id);
      saveSales(updatedSales);
      loadData();
    }
  };

  const resetForm = () => {
    setFormData({
      date: new Date().toISOString().split('T')[0],
      orderNo: '',
      challanNo: '',
      vendor: '',
      customer: '',
      teamName: '',
      item: '',
      quantity: '',
      rate: '',
      totalAmount: '',
      freight: ''
    });
    setEditingId(null);
  };

  return (
    <div className="page">
      <h2>Sales</h2>

      {/* Sales Form */}
      <div className="form-container">
        <h3>{editingId ? 'Edit Sale' : 'Add New Sale'}</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Date *</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Order No.</label>
              <input
                type="text"
                name="orderNo"
                value={formData.orderNo}
                onChange={handleInputChange}
                placeholder="Order number"
              />
            </div>

            <div className="form-group">
              <label>Challan No.</label>
              <input
                type="text"
                name="challanNo"
                value={formData.challanNo}
                onChange={handleInputChange}
                placeholder="Challan number"
              />
            </div>

            <div className="form-group">
              <label>Vendor</label>
              <select
                name="vendor"
                value={formData.vendor}
                onChange={handleInputChange}
              >
                <option value="">Select Vendor</option>
                {vendors.map(vendor => (
                  <option key={vendor.id} value={vendor.name}>
                    {vendor.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Customer *</label>
              <select
                name="customer"
                value={formData.customer}
                onChange={handleInputChange}
                required
              >
                <option value="">Select Customer</option>
                {customers.map(customer => (
                  <option key={customer.id} value={customer.name}>
                    {customer.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Team Name</label>
              <select
                name="teamName"
                value={formData.teamName}
                onChange={handleInputChange}
              >
                <option value="">Select Team</option>
                {teams.map(team => (
                  <option key={team.id} value={team.name}>
                    {team.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Item *</label>
              <select
                name="item"
                value={formData.item}
                onChange={handleInputChange}
                required
              >
                <option value="">Select Item</option>
                {items.map(item => (
                  <option key={item.id} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Quantity *</label>
              <input
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleInputChange}
                placeholder="0"
                step="0.01"
                required
              />
            </div>

            <div className="form-group">
              <label>Rate *</label>
              <input
                type="number"
                name="rate"
                value={formData.rate}
                onChange={handleInputChange}
                placeholder="0.00"
                step="0.01"
                required
              />
            </div>

            <div className="form-group">
              <label>Freight</label>
              <input
                type="number"
                name="freight"
                value={formData.freight}
                onChange={handleInputChange}
                placeholder="0.00"
                step="0.01"
              />
            </div>

            <div className="form-group">
              <label>Total Amount</label>
              <input
                type="number"
                name="totalAmount"
                value={formData.totalAmount}
                onChange={handleInputChange}
                placeholder="Auto-calculated"
                step="0.01"
                readOnly
                style={{ backgroundColor: '#f0f0f0' }}
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              {editingId ? 'Update Sale' : 'Add Sale'}
            </button>
            {editingId && (
              <button type="button" className="btn btn-secondary" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Sales List */}
      <h3>Sales Transactions</h3>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Order No.</th>
              <th>Challan No.</th>
              <th>Vendor</th>
              <th>Customer</th>
              <th>Team</th>
              <th>Item</th>
              <th>Qty</th>
              <th>Rate</th>
              <th>Total</th>
              <th>Freight</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {sales.length > 0 ? (
              sales.map(sale => (
                <tr key={sale.id}>
                  <td>{new Date(sale.date).toLocaleDateString()}</td>
                  <td>{sale.orderNo}</td>
                  <td>{sale.challanNo}</td>
                  <td>{sale.vendor}</td>
                  <td>{sale.customer}</td>
                  <td>{sale.teamName}</td>
                  <td>{sale.item}</td>
                  <td>{sale.quantity}</td>
                  <td>₹{parseFloat(sale.rate).toFixed(2)}</td>
                  <td>₹{parseFloat(sale.totalAmount).toFixed(2)}</td>
                  <td>₹{parseFloat(sale.freight || 0).toFixed(2)}</td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="btn btn-small btn-primary"
                        onClick={() => handleEdit(sale)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-small btn-danger"
                        onClick={() => handleDelete(sale.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="12" style={{ textAlign: 'center' }}>
                  No sales transactions found. Add your first sale above.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {sales.length > 0 && (
        <div style={{ marginTop: '20px', textAlign: 'right', fontSize: '1.2rem', fontWeight: 'bold' }}>
          Total Sales: ₹
          {sales.reduce((sum, sale) => sum + parseFloat(sale.totalAmount || 0), 0).toFixed(2)}
        </div>
      )}
    </div>
  );
}

export default Sales;
