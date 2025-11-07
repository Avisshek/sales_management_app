import { useState, useEffect } from 'react';
import { getPayments, savePayments, getCustomers, getVendors } from '../utils/storage';

function PaymentReceipts() {
  const [payments, setPayments] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [filterType, setFilterType] = useState('all'); // all, payment, receipt

  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    type: 'receipt', // payment or receipt
    entity: '', // customer or vendor name
    amount: '',
    paymentMode: 'cash', // cash, cheque, bank_transfer, upi
    referenceNo: '',
    notes: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setPayments(getPayments());
    setCustomers(getCustomers());
    setVendors(getVendors());
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const paymentsData = getPayments();

    if (editingId !== null) {
      // Update existing payment
      const updatedPayments = paymentsData.map(payment =>
        payment.id === editingId ? { ...formData, id: editingId } : payment
      );
      savePayments(updatedPayments);
      setEditingId(null);
    } else {
      // Add new payment
      const newPayment = {
        ...formData,
        id: Date.now()
      };
      savePayments([...paymentsData, newPayment]);
    }

    resetForm();
    loadData();
  };

  const handleEdit = (payment) => {
    setFormData(payment);
    setEditingId(payment.id);
  };

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this entry?')) {
      const paymentsData = getPayments();
      const updatedPayments = paymentsData.filter(payment => payment.id !== id);
      savePayments(updatedPayments);
      loadData();
    }
  };

  const resetForm = () => {
    setFormData({
      date: new Date().toISOString().split('T')[0],
      type: 'receipt',
      entity: '',
      amount: '',
      paymentMode: 'cash',
      referenceNo: '',
      notes: ''
    });
    setEditingId(null);
  };

  // Get entity list based on payment type
  const getEntityList = () => {
    return formData.type === 'receipt' ? customers : vendors;
  };

  // Filter payments based on selected filter
  const filteredPayments = payments.filter(payment => {
    if (filterType === 'all') return true;
    return payment.type === filterType;
  });

  // Calculate totals
  const totalReceipts = payments
    .filter(p => p.type === 'receipt')
    .reduce((sum, p) => sum + parseFloat(p.amount || 0), 0);

  const totalPayments = payments
    .filter(p => p.type === 'payment')
    .reduce((sum, p) => sum + parseFloat(p.amount || 0), 0);

  return (
    <div className="page">
      <h2>Payment & Receipts</h2>

      {/* Summary Cards */}
      <div className="summary-cards" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="summary-card" style={{ background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)' }}>
          <h3>Total Receipts</h3>
          <div className="amount">₹{totalReceipts.toFixed(2)}</div>
        </div>
        <div className="summary-card" style={{ background: 'linear-gradient(135deg, #eb3349 0%, #f45c43 100%)' }}>
          <h3>Total Payments</h3>
          <div className="amount">₹{totalPayments.toFixed(2)}</div>
        </div>
        <div className="summary-card" style={{ background: 'linear-gradient(135deg, #4e54c8 0%, #8f94fb 100%)' }}>
          <h3>Net Balance</h3>
          <div className="amount">₹{(totalReceipts - totalPayments).toFixed(2)}</div>
        </div>
      </div>

      {/* Payment Form */}
      <div className="form-container">
        <h3>{editingId ? 'Edit Entry' : 'Add New Entry'}</h3>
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
              <label>Type *</label>
              <select
                name="type"
                value={formData.type}
                onChange={handleInputChange}
                required
              >
                <option value="receipt">Receipt (Money Received)</option>
                <option value="payment">Payment (Money Paid)</option>
              </select>
            </div>

            <div className="form-group">
              <label>{formData.type === 'receipt' ? 'From Customer' : 'To Vendor'} *</label>
              <select
                name="entity"
                value={formData.entity}
                onChange={handleInputChange}
                required
              >
                <option value="">
                  Select {formData.type === 'receipt' ? 'Customer' : 'Vendor'}
                </option>
                {getEntityList().map(entity => (
                  <option key={entity.id} value={entity.name}>
                    {entity.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Amount *</label>
              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleInputChange}
                placeholder="0.00"
                step="0.01"
                required
              />
            </div>

            <div className="form-group">
              <label>Payment Mode *</label>
              <select
                name="paymentMode"
                value={formData.paymentMode}
                onChange={handleInputChange}
                required
              >
                <option value="cash">Cash</option>
                <option value="cheque">Cheque</option>
                <option value="bank_transfer">Bank Transfer</option>
                <option value="upi">UPI</option>
              </select>
            </div>

            <div className="form-group">
              <label>Reference No.</label>
              <input
                type="text"
                name="referenceNo"
                value={formData.referenceNo}
                onChange={handleInputChange}
                placeholder="Transaction reference"
              />
            </div>

            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label>Notes</label>
              <input
                type="text"
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                placeholder="Additional notes"
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              {editingId ? 'Update Entry' : 'Add Entry'}
            </button>
            {editingId && (
              <button type="button" className="btn btn-secondary" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Filter Tabs */}
      <div className="tabs">
        <button
          className={`tab ${filterType === 'all' ? 'active' : ''}`}
          onClick={() => setFilterType('all')}
        >
          All Entries
        </button>
        <button
          className={`tab ${filterType === 'receipt' ? 'active' : ''}`}
          onClick={() => setFilterType('receipt')}
        >
          Receipts
        </button>
        <button
          className={`tab ${filterType === 'payment' ? 'active' : ''}`}
          onClick={() => setFilterType('payment')}
        >
          Payments
        </button>
      </div>

      {/* Payments List */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Type</th>
              <th>Customer/Vendor</th>
              <th>Amount</th>
              <th>Payment Mode</th>
              <th>Reference No.</th>
              <th>Notes</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredPayments.length > 0 ? (
              filteredPayments.map(payment => (
                <tr key={payment.id}>
                  <td>{new Date(payment.date).toLocaleDateString()}</td>
                  <td>
                    <span
                      style={{
                        padding: '4px 8px',
                        borderRadius: '4px',
                        backgroundColor: payment.type === 'receipt' ? '#d4edda' : '#f8d7da',
                        color: payment.type === 'receipt' ? '#155724' : '#721c24',
                        fontWeight: '600'
                      }}
                    >
                      {payment.type === 'receipt' ? 'Receipt' : 'Payment'}
                    </span>
                  </td>
                  <td>{payment.entity}</td>
                  <td>₹{parseFloat(payment.amount).toFixed(2)}</td>
                  <td>{payment.paymentMode.replace('_', ' ').toUpperCase()}</td>
                  <td>{payment.referenceNo}</td>
                  <td>{payment.notes}</td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="btn btn-small btn-primary"
                        onClick={() => handleEdit(payment)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-small btn-danger"
                        onClick={() => handleDelete(payment.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" style={{ textAlign: 'center' }}>
                  No {filterType === 'all' ? '' : filterType} entries found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PaymentReceipts;
