// Local storage utilities for managing application data

const STORAGE_KEYS = {
  SALES: 'sales_transactions',
  PURCHASES: 'purchase_transactions',
  PAYMENTS: 'payment_receipts',
  CUSTOMERS: 'customers',
  ITEMS: 'items',
  VENDORS: 'vendors',
  TEAMS: 'teams'
};

// Generic storage functions
export const getData = (key) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return [];
  }
};

export const saveData = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error('Error saving to localStorage:', error);
    return false;
  }
};

// Sales transactions
export const getSales = () => getData(STORAGE_KEYS.SALES);
export const saveSales = (sales) => saveData(STORAGE_KEYS.SALES, sales);

// Purchase transactions
export const getPurchases = () => getData(STORAGE_KEYS.PURCHASES);
export const savePurchases = (purchases) => saveData(STORAGE_KEYS.PURCHASES, purchases);

// Payment and receipts
export const getPayments = () => getData(STORAGE_KEYS.PAYMENTS);
export const savePayments = (payments) => saveData(STORAGE_KEYS.PAYMENTS, payments);

// Customers
export const getCustomers = () => getData(STORAGE_KEYS.CUSTOMERS);
export const saveCustomers = (customers) => saveData(STORAGE_KEYS.CUSTOMERS, customers);

// Items
export const getItems = () => getData(STORAGE_KEYS.ITEMS);
export const saveItems = (items) => saveData(STORAGE_KEYS.ITEMS, items);

// Vendors
export const getVendors = () => getData(STORAGE_KEYS.VENDORS);
export const saveVendors = (vendors) => saveData(STORAGE_KEYS.VENDORS, vendors);

// Teams
export const getTeams = () => getData(STORAGE_KEYS.TEAMS);
export const saveTeams = (teams) => saveData(STORAGE_KEYS.TEAMS, teams);

// Initialize default data if needed
export const initializeDefaultData = () => {
  if (getCustomers().length === 0) {
    saveCustomers([
      { id: 1, name: 'Sample Customer', teamName: 'Team A' }
    ]);
  }
  if (getItems().length === 0) {
    saveItems([
      { id: 1, name: 'Sample Item', description: 'Sample product' }
    ]);
  }
  if (getVendors().length === 0) {
    saveVendors([
      { id: 1, name: 'Sample Vendor' }
    ]);
  }
  if (getTeams().length === 0) {
    saveTeams([
      { id: 1, name: 'Team A' },
      { id: 2, name: 'Team B' }
    ]);
  }
};
