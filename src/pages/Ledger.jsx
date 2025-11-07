import { useState, useEffect } from 'react';
import { getSales, getPurchases } from '../utils/storage';
import { getSalesByCustomer, getPurchasesByVendor } from '../utils/calculations';

function Ledger() {
  const [viewMode, setViewMode] = useState('customers'); // customers or vendors
  const [sales, setSales] = useState([]);
  const [purchases, setPurchases] = useState([]);
  const [selectedEntity, setSelectedEntity] = useState(null);
  const [detailTransactions, setDetailTransactions] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setSales(getSales());
    setPurchases(getPurchases());
  };

  const customerSales = getSalesByCustomer(sales);
  const vendorPurchases = getPurchasesByVendor(purchases);

  const handleViewDetails = (entity, type) => {
    setSelectedEntity(entity);

    if (type === 'customer') {
      const transactions = sales.filter(sale => sale.customer === entity);
      setDetailTransactions(transactions);
    } else {
      const transactions = purchases.filter(purchase => purchase.vendor === entity);
      setDetailTransactions(transactions);
    }
  };

  const closeDetails = () => {
    setSelectedEntity(null);
    setDetailTransactions([]);
  };

  return (
    <div className="page">
      <h2>Ledger</h2>

      {/* View Mode Tabs */}
      <div className="tabs">
        <button
          className={`tab ${viewMode === 'customers' ? 'active' : ''}`}
          onClick={() => {
            setViewMode('customers');
            closeDetails();
          }}
        >
          Customer Sales
        </button>
        <button
          className={`tab ${viewMode === 'vendors' ? 'active' : ''}`}
          onClick={() => {
            setViewMode('vendors');
            closeDetails();
          }}
        >
          Vendor Purchases
        </button>
      </div>

      {/* Customer Sales View */}
      {viewMode === 'customers' && (
        <div>
          <h3>Total Sales by Customer</h3>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Customer Name</th>
                  <th>Total Sales Amount</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {customerSales.length > 0 ? (
                  customerSales
                    .sort((a, b) => parseFloat(b.total) - parseFloat(a.total))
                    .map((customer, index) => (
                      <tr key={index}>
                        <td>{customer.customer}</td>
                        <td>₹{customer.total}</td>
                        <td>
                          <button
                            className="btn btn-small btn-primary"
                            onClick={() => handleViewDetails(customer.customer, 'customer')}
                          >
                            View Details
                          </button>
                        </td>
                      </tr>
                    ))
                ) : (
                  <tr>
                    <td colSpan="3" style={{ textAlign: 'center' }}>
                      No customer sales data available
                    </td>
                  </tr>
                )}
              </tbody>
              {customerSales.length > 0 && (
                <tfoot>
                  <tr style={{ fontWeight: 'bold', backgroundColor: '#f8f9fa' }}>
                    <td>Grand Total</td>
                    <td>
                      ₹
                      {customerSales
                        .reduce((sum, customer) => sum + parseFloat(customer.total), 0)
                        .toFixed(2)}
                    </td>
                    <td></td>
                  </tr>
                </tfoot>
              )}
            </table>
          </div>
        </div>
      )}

      {/* Vendor Purchases View */}
      {viewMode === 'vendors' && (
        <div>
          <h3>Total Purchases by Vendor</h3>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Vendor Name</th>
                  <th>Total Purchase Amount</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {vendorPurchases.length > 0 ? (
                  vendorPurchases
                    .sort((a, b) => parseFloat(b.total) - parseFloat(a.total))
                    .map((vendor, index) => (
                      <tr key={index}>
                        <td>{vendor.vendor}</td>
                        <td>₹{vendor.total}</td>
                        <td>
                          <button
                            className="btn btn-small btn-primary"
                            onClick={() => handleViewDetails(vendor.vendor, 'vendor')}
                          >
                            View Details
                          </button>
                        </td>
                      </tr>
                    ))
                ) : (
                  <tr>
                    <td colSpan="3" style={{ textAlign: 'center' }}>
                      No vendor purchases data available
                    </td>
                  </tr>
                )}
              </tbody>
              {vendorPurchases.length > 0 && (
                <tfoot>
                  <tr style={{ fontWeight: 'bold', backgroundColor: '#f8f9fa' }}>
                    <td>Grand Total</td>
                    <td>
                      ₹
                      {vendorPurchases
                        .reduce((sum, vendor) => sum + parseFloat(vendor.total), 0)
                        .toFixed(2)}
                    </td>
                    <td></td>
                  </tr>
                </tfoot>
              )}
            </table>
          </div>
        </div>
      )}

      {/* Transaction Details Modal */}
      {selectedEntity && (
        <div
          style={{
            marginTop: '30px',
            padding: '20px',
            border: '2px solid #3498db',
            borderRadius: '8px',
            backgroundColor: '#f8f9fa'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
            <h3>
              Transactions for: {selectedEntity}
            </h3>
            <button className="btn btn-secondary btn-small" onClick={closeDetails}>
              Close
            </button>
          </div>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>{viewMode === 'customers' ? 'Order No.' : 'Challan No.'}</th>
                  <th>Item</th>
                  <th>Quantity</th>
                  <th>Rate</th>
                  <th>Total Amount</th>
                  <th>Freight</th>
                </tr>
              </thead>
              <tbody>
                {detailTransactions.map((transaction, index) => (
                  <tr key={index}>
                    <td>{new Date(transaction.date).toLocaleDateString()}</td>
                    <td>{transaction.orderNo || transaction.challanNo}</td>
                    <td>{transaction.item}</td>
                    <td>{transaction.quantity}</td>
                    <td>₹{parseFloat(transaction.rate).toFixed(2)}</td>
                    <td>₹{parseFloat(transaction.totalAmount).toFixed(2)}</td>
                    <td>₹{parseFloat(transaction.freight || 0).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr style={{ fontWeight: 'bold', backgroundColor: '#fff' }}>
                  <td colSpan="5" style={{ textAlign: 'right' }}>Total:</td>
                  <td>
                    ₹
                    {detailTransactions
                      .reduce((sum, t) => sum + parseFloat(t.totalAmount || 0), 0)
                      .toFixed(2)}
                  </td>
                  <td>
                    ₹
                    {detailTransactions
                      .reduce((sum, t) => sum + parseFloat(t.freight || 0), 0)
                      .toFixed(2)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default Ledger;
