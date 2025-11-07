import { BrowserRouter as Router, Routes, Route, Link, NavLink } from 'react-router-dom';
import { useEffect } from 'react';
import './App.css';

// Import pages
import Summary from './pages/Summary';
import Sales from './pages/Sales';
import Purchases from './pages/Purchases';
import Ledger from './pages/Ledger';
import PaymentReceipts from './pages/PaymentReceipts';
import Customers from './pages/Customers';
import Items from './pages/Items';

// Import utilities
import { initializeDefaultData } from './utils/storage';

function App() {
  useEffect(() => {
    // Initialize default data on first load
    initializeDefaultData();
  }, []);

  return (
    <Router>
      <div className="app">
        <aside className="sidebar">
          <h1>Sales Manager</h1>
          <nav>
            <ul>
              <li>
                <NavLink
                  to="/"
                  className={({ isActive }) => isActive ? 'active' : ''}
                  end
                >
                  Summary
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/sales"
                  className={({ isActive }) => isActive ? 'active' : ''}
                >
                  Sales
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/purchases"
                  className={({ isActive }) => isActive ? 'active' : ''}
                >
                  Purchases
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/ledger"
                  className={({ isActive }) => isActive ? 'active' : ''}
                >
                  Ledger
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/payments"
                  className={({ isActive }) => isActive ? 'active' : ''}
                >
                  Payment & Receipts
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/customers"
                  className={({ isActive }) => isActive ? 'active' : ''}
                >
                  Customers
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/items"
                  className={({ isActive }) => isActive ? 'active' : ''}
                >
                  Items
                </NavLink>
              </li>
            </ul>
          </nav>
        </aside>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Summary />} />
            <Route path="/sales" element={<Sales />} />
            <Route path="/purchases" element={<Purchases />} />
            <Route path="/ledger" element={<Ledger />} />
            <Route path="/payments" element={<PaymentReceipts />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/items" element={<Items />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
