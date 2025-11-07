// Calculation utilities for aggregating data

// Get sales total by customer
export const getSalesByCustomer = (sales) => {
  const customerTotals = {};

  sales.forEach(sale => {
    const customer = sale.customer || 'Unknown';
    const total = parseFloat(sale.totalAmount) || 0;

    if (!customerTotals[customer]) {
      customerTotals[customer] = 0;
    }
    customerTotals[customer] += total;
  });

  return Object.entries(customerTotals).map(([customer, total]) => ({
    customer,
    total: total.toFixed(2)
  }));
};

// Get purchases total by vendor
export const getPurchasesByVendor = (purchases) => {
  const vendorTotals = {};

  purchases.forEach(purchase => {
    const vendor = purchase.vendor || 'Unknown';
    const total = parseFloat(purchase.totalAmount) || 0;

    if (!vendorTotals[vendor]) {
      vendorTotals[vendor] = 0;
    }
    vendorTotals[vendor] += total;
  });

  return Object.entries(vendorTotals).map(([vendor, total]) => ({
    vendor,
    total: total.toFixed(2)
  }));
};

// Get monthly sales data
export const getMonthlySales = (sales, year) => {
  const monthlyData = Array(12).fill(0);

  sales.forEach(sale => {
    const date = new Date(sale.date);
    if (date.getFullYear() === year) {
      const month = date.getMonth();
      const total = parseFloat(sale.totalAmount) || 0;
      monthlyData[month] += total;
    }
  });

  return monthlyData;
};

// Get monthly purchases data
export const getMonthlyPurchases = (purchases, year) => {
  const monthlyData = Array(12).fill(0);

  purchases.forEach(purchase => {
    const date = new Date(purchase.date);
    if (date.getFullYear() === year) {
      const month = date.getMonth();
      const total = parseFloat(purchase.totalAmount) || 0;
      monthlyData[month] += total;
    }
  });

  return monthlyData;
};

// Get yearly totals
export const getYearlyTotals = (transactions) => {
  const yearlyTotals = {};

  transactions.forEach(transaction => {
    const year = new Date(transaction.date).getFullYear();
    const total = parseFloat(transaction.totalAmount) || 0;

    if (!yearlyTotals[year]) {
      yearlyTotals[year] = 0;
    }
    yearlyTotals[year] += total;
  });

  return yearlyTotals;
};

// Calculate total amount from quantity and rate
export const calculateTotal = (quantity, rate, freight = 0) => {
  const qty = parseFloat(quantity) || 0;
  const rt = parseFloat(rate) || 0;
  const fr = parseFloat(freight) || 0;
  return (qty * rt + fr).toFixed(2);
};

// Get payment balance for a customer/vendor
export const getBalance = (payments, entity) => {
  let received = 0;
  let paid = 0;

  payments.forEach(payment => {
    if (payment.entity === entity) {
      if (payment.type === 'receipt') {
        received += parseFloat(payment.amount) || 0;
      } else if (payment.type === 'payment') {
        paid += parseFloat(payment.amount) || 0;
      }
    }
  });

  return { received, paid, balance: received - paid };
};

// Month names
export const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];
