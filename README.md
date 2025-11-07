# Sales Management Application

A comprehensive bookkeeping application for managing sales, purchases, customers, vendors, and inventory. Built with React and Vite, featuring local storage for data persistence.

## Features

### 1. Summary Dashboard
- View total sales and purchases
- Monthly and yearly sales/purchase breakdown
- Vendor purchase totals
- Net profit calculation
- Quick statistics cards

### 2. Sales Management
- Record sales transactions with:
  - Date, Order Number, Challan Number
  - Vendor, Customer, Team Name
  - Item, Quantity, Rate
  - Auto-calculated Total Amount
  - Freight charges
- Edit and delete transactions
- View all sales history

### 3. Purchases Management
- Record purchase transactions with:
  - Date, Challan Number
  - Vendor, Customer, Team Name
  - Item, Quantity, Rate
  - Auto-calculated Total Amount
  - Freight charges
- Edit and delete transactions
- View all purchase history

### 4. Ledger
- View total sales by customer
- View total purchases by vendor
- Detailed transaction history for each customer/vendor
- Quick balance overview

### 5. Payment & Receipts
- Record payments made and received
- Track payment modes (Cash, Cheque, Bank Transfer, UPI)
- View receipts and payments separately
- Calculate net balance
- Add reference numbers and notes

### 6. Customer Management
- Manage customers with contact details
- Manage teams and assign customers to teams
- Manage vendors with contact information
- Store email and address information

### 7. Items/Products Management
- Add and manage product catalog
- Track product descriptions
- Set units of measurement
- HSN code support
- Purchase and selling rates
- Automatic margin calculation

## Technology Stack

- **Frontend**: React 18
- **Build Tool**: Vite
- **Routing**: React Router v6
- **Storage**: LocalStorage API
- **Styling**: Custom CSS

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Preview Production Build

```bash
npm run preview
```

## Usage

1. **First Time Setup**: The app will automatically create sample data (customers, items, vendors, teams) on first load.

2. **Adding Data**:
   - Start by adding customers and vendors in the Customers page
   - Add your products in the Items page
   - Create teams if needed

3. **Recording Transactions**:
   - Go to Sales page to record sales transactions
   - Go to Purchases page to record purchase transactions
   - Use Payment & Receipts to track money flow

4. **Viewing Reports**:
   - Summary page shows overall statistics
   - Ledger page shows customer/vendor wise totals
   - All pages have filtering and search capabilities

## Data Storage

All data is stored locally in your browser using LocalStorage. This means:
- Data persists across browser sessions
- Data is specific to your browser
- Clearing browser data will remove all records
- No internet connection required

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## License

ISC
