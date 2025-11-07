import { useState, useEffect } from 'react';
import { getSales, getPurchases, getCustomers, getItems } from '../utils/storage';
import {
  getMonthlySales,
  getMonthlyPurchases,
  getYearlyTotals,
  getPurchasesByVendor,
  MONTHS
} from '../utils/calculations';

function Summary() {
  const [sales, setSales] = useState([]);
  const [purchases, setPurchases] = useState([]);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [viewMode, setViewMode] = useState('monthly'); // monthly or yearly
  const [availableYears, setAvailableYears] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    const salesData = getSales();
    const purchasesData = getPurchases();
    setSales(salesData);
    setPurchases(purchasesData);

    // Get available years from data
    const years = new Set();
    [...salesData, ...purchasesData].forEach(item => {
      if (item.date) {
        years.add(new Date(item.date).getFullYear());
      }
    });
    const yearArray = Array.from(years).sort((a, b) => b - a);
    if (yearArray.length === 0) {
      yearArray.push(new Date().getFullYear());
    }
    setAvailableYears(yearArray);
  };

  // Calculate totals
  const monthlySalesData = getMonthlySales(sales, selectedYear);
  const monthlyPurchasesData = getMonthlyPurchases(purchases, selectedYear);
  const yearlySalesTotals = getYearlyTotals(sales);
  const yearlyPurchasesTotals = getYearlyTotals(purchases);
  const vendorPurchases = getPurchasesByVendor(purchases);

  const totalSalesAmount = sales.reduce(
    (sum, sale) => sum + (parseFloat(sale.totalAmount) || 0),
    0
  );

  const totalPurchasesAmount = purchases.reduce(
    (sum, purchase) => sum + (parseFloat(purchase.totalAmount) || 0),
    0
  );

  const totalCustomers = getCustomers().length;
  const totalItems = getItems().length;

  return (
    <div className="page">
      <h2>Summary</h2>

      {/* Summary Cards */}
      <div className="summary-cards">
        <div className="summary-card sales">
          <h3>Total Sales</h3>
          <div className="amount">₹{totalSalesAmount.toFixed(2)}</div>
          <p>{sales.length} transactions</p>
        </div>
        <div className="summary-card purchases">
          <h3>Total Purchases</h3>
          <div className="amount">₹{totalPurchasesAmount.toFixed(2)}</div>
          <p>{purchases.length} transactions</p>
        </div>
        <div className="summary-card payments">
          <h3>Net Profit</h3>
          <div className="amount">
            ₹{(totalSalesAmount - totalPurchasesAmount).toFixed(2)}
          </div>
        </div>
        <div className="summary-card customers">
          <h3>Customers & Items</h3>
          <div className="amount">{totalCustomers} / {totalItems}</div>
          <p>Customers / Items</p>
        </div>
      </div>

      {/* View Mode Tabs */}
      <div className="tabs">
        <button
          className={`tab ${viewMode === 'monthly' ? 'active' : ''}`}
          onClick={() => setViewMode('monthly')}
        >
          Monthly View
        </button>
        <button
          className={`tab ${viewMode === 'yearly' ? 'active' : ''}`}
          onClick={() => setViewMode('yearly')}
        >
          Yearly View
        </button>
        <button
          className={`tab ${viewMode === 'vendors' ? 'active' : ''}`}
          onClick={() => setViewMode('vendors')}
        >
          Vendor Purchases
        </button>
      </div>

      {/* Monthly View */}
      {viewMode === 'monthly' && (
        <div>
          <div className="filters">
            <div className="filter-group">
              <label>Select Year:</label>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(parseInt(e.target.value))}
              >
                {availableYears.map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>
          </div>

          <h3>Monthly Sales for {selectedYear}</h3>
          <div className="monthly-grid">
            {MONTHS.map((month, index) => (
              <div key={month} className="month-card">
                <h4>{month}</h4>
                <div className="value">₹{monthlySalesData[index].toFixed(2)}</div>
              </div>
            ))}
          </div>

          <h3 style={{ marginTop: '30px' }}>Monthly Purchases for {selectedYear}</h3>
          <div className="monthly-grid">
            {MONTHS.map((month, index) => (
              <div key={month} className="month-card">
                <h4>{month}</h4>
                <div className="value">₹{monthlyPurchasesData[index].toFixed(2)}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Yearly View */}
      {viewMode === 'yearly' && (
        <div>
          <h3>Yearly Sales</h3>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Year</th>
                  <th>Total Sales</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(yearlySalesTotals).length > 0 ? (
                  Object.entries(yearlySalesTotals)
                    .sort(([a], [b]) => b - a)
                    .map(([year, total]) => (
                      <tr key={year}>
                        <td>{year}</td>
                        <td>₹{total.toFixed(2)}</td>
                      </tr>
                    ))
                ) : (
                  <tr>
                    <td colSpan="2" style={{ textAlign: 'center' }}>
                      No sales data available
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <h3 style={{ marginTop: '30px' }}>Yearly Purchases</h3>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Year</th>
                  <th>Total Purchases</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(yearlyPurchasesTotals).length > 0 ? (
                  Object.entries(yearlyPurchasesTotals)
                    .sort(([a], [b]) => b - a)
                    .map(([year, total]) => (
                      <tr key={year}>
                        <td>{year}</td>
                        <td>₹{total.toFixed(2)}</td>
                      </tr>
                    ))
                ) : (
                  <tr>
                    <td colSpan="2" style={{ textAlign: 'center' }}>
                      No purchases data available
                    </td>
                  </tr>
                )}
              </tbody>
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
                  <th>Vendor</th>
                  <th>Total Purchase Amount</th>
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
                      </tr>
                    ))
                ) : (
                  <tr>
                    <td colSpan="2" style={{ textAlign: 'center' }}>
                      No vendor purchases available
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default Summary;
