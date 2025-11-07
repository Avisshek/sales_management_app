import { useState, useEffect } from 'react';
import { getCustomers, saveCustomers, getTeams, saveTeams, getVendors, saveVendors } from '../utils/storage';

function Customers() {
  const [viewMode, setViewMode] = useState('customers'); // customers, teams, vendors
  const [customers, setCustomers] = useState([]);
  const [teams, setTeams] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [editingId, setEditingId] = useState(null);

  // Customer form data
  const [customerForm, setCustomerForm] = useState({
    name: '',
    teamName: '',
    contact: '',
    email: '',
    address: ''
  });

  // Team form data
  const [teamForm, setTeamForm] = useState({
    name: '',
    description: ''
  });

  // Vendor form data
  const [vendorForm, setVendorForm] = useState({
    name: '',
    contact: '',
    email: '',
    address: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setCustomers(getCustomers());
    setTeams(getTeams());
    setVendors(getVendors());
  };

  // Customer handlers
  const handleCustomerChange = (e) => {
    const { name, value } = e.target;
    setCustomerForm(prev => ({ ...prev, [name]: value }));
  };

  const handleCustomerSubmit = (e) => {
    e.preventDefault();
    const customersData = getCustomers();

    if (editingId !== null) {
      const updated = customersData.map(c =>
        c.id === editingId ? { ...customerForm, id: editingId } : c
      );
      saveCustomers(updated);
    } else {
      const newCustomer = { ...customerForm, id: Date.now() };
      saveCustomers([...customersData, newCustomer]);
    }

    resetCustomerForm();
    loadData();
  };

  const handleEditCustomer = (customer) => {
    setCustomerForm(customer);
    setEditingId(customer.id);
  };

  const handleDeleteCustomer = (id) => {
    if (confirm('Are you sure you want to delete this customer?')) {
      const updated = getCustomers().filter(c => c.id !== id);
      saveCustomers(updated);
      loadData();
    }
  };

  const resetCustomerForm = () => {
    setCustomerForm({ name: '', teamName: '', contact: '', email: '', address: '' });
    setEditingId(null);
  };

  // Team handlers
  const handleTeamChange = (e) => {
    const { name, value } = e.target;
    setTeamForm(prev => ({ ...prev, [name]: value }));
  };

  const handleTeamSubmit = (e) => {
    e.preventDefault();
    const teamsData = getTeams();

    if (editingId !== null) {
      const updated = teamsData.map(t =>
        t.id === editingId ? { ...teamForm, id: editingId } : t
      );
      saveTeams(updated);
    } else {
      const newTeam = { ...teamForm, id: Date.now() };
      saveTeams([...teamsData, newTeam]);
    }

    resetTeamForm();
    loadData();
  };

  const handleEditTeam = (team) => {
    setTeamForm(team);
    setEditingId(team.id);
  };

  const handleDeleteTeam = (id) => {
    if (confirm('Are you sure you want to delete this team?')) {
      const updated = getTeams().filter(t => t.id !== id);
      saveTeams(updated);
      loadData();
    }
  };

  const resetTeamForm = () => {
    setTeamForm({ name: '', description: '' });
    setEditingId(null);
  };

  // Vendor handlers
  const handleVendorChange = (e) => {
    const { name, value } = e.target;
    setVendorForm(prev => ({ ...prev, [name]: value }));
  };

  const handleVendorSubmit = (e) => {
    e.preventDefault();
    const vendorsData = getVendors();

    if (editingId !== null) {
      const updated = vendorsData.map(v =>
        v.id === editingId ? { ...vendorForm, id: editingId } : v
      );
      saveVendors(updated);
    } else {
      const newVendor = { ...vendorForm, id: Date.now() };
      saveVendors([...vendorsData, newVendor]);
    }

    resetVendorForm();
    loadData();
  };

  const handleEditVendor = (vendor) => {
    setVendorForm(vendor);
    setEditingId(vendor.id);
  };

  const handleDeleteVendor = (id) => {
    if (confirm('Are you sure you want to delete this vendor?')) {
      const updated = getVendors().filter(v => v.id !== id);
      saveVendors(updated);
      loadData();
    }
  };

  const resetVendorForm = () => {
    setVendorForm({ name: '', contact: '', email: '', address: '' });
    setEditingId(null);
  };

  return (
    <div className="page">
      <h2>Customers, Teams & Vendors</h2>

      {/* View Mode Tabs */}
      <div className="tabs">
        <button
          className={`tab ${viewMode === 'customers' ? 'active' : ''}`}
          onClick={() => {
            setViewMode('customers');
            setEditingId(null);
          }}
        >
          Customers
        </button>
        <button
          className={`tab ${viewMode === 'teams' ? 'active' : ''}`}
          onClick={() => {
            setViewMode('teams');
            setEditingId(null);
          }}
        >
          Teams
        </button>
        <button
          className={`tab ${viewMode === 'vendors' ? 'active' : ''}`}
          onClick={() => {
            setViewMode('vendors');
            setEditingId(null);
          }}
        >
          Vendors
        </button>
      </div>

      {/* Customers View */}
      {viewMode === 'customers' && (
        <div>
          <div className="form-container">
            <h3>{editingId ? 'Edit Customer' : 'Add New Customer'}</h3>
            <form onSubmit={handleCustomerSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Customer Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={customerForm.name}
                    onChange={handleCustomerChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Team Name</label>
                  <select
                    name="teamName"
                    value={customerForm.teamName}
                    onChange={handleCustomerChange}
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
                  <label>Contact</label>
                  <input
                    type="text"
                    name="contact"
                    value={customerForm.contact}
                    onChange={handleCustomerChange}
                  />
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={customerForm.email}
                    onChange={handleCustomerChange}
                  />
                </div>

                <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                  <label>Address</label>
                  <input
                    type="text"
                    name="address"
                    value={customerForm.address}
                    onChange={handleCustomerChange}
                  />
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  {editingId ? 'Update Customer' : 'Add Customer'}
                </button>
                {editingId && (
                  <button type="button" className="btn btn-secondary" onClick={resetCustomerForm}>
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          <h3>Customer List</h3>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Team</th>
                  <th>Contact</th>
                  <th>Email</th>
                  <th>Address</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {customers.length > 0 ? (
                  customers.map(customer => (
                    <tr key={customer.id}>
                      <td>{customer.name}</td>
                      <td>{customer.teamName}</td>
                      <td>{customer.contact}</td>
                      <td>{customer.email}</td>
                      <td>{customer.address}</td>
                      <td>
                        <div className="action-buttons">
                          <button
                            className="btn btn-small btn-primary"
                            onClick={() => handleEditCustomer(customer)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-small btn-danger"
                            onClick={() => handleDeleteCustomer(customer.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" style={{ textAlign: 'center' }}>
                      No customers found. Add your first customer above.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Teams View */}
      {viewMode === 'teams' && (
        <div>
          <div className="form-container">
            <h3>{editingId ? 'Edit Team' : 'Add New Team'}</h3>
            <form onSubmit={handleTeamSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Team Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={teamForm.name}
                    onChange={handleTeamChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Description</label>
                  <input
                    type="text"
                    name="description"
                    value={teamForm.description}
                    onChange={handleTeamChange}
                  />
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  {editingId ? 'Update Team' : 'Add Team'}
                </button>
                {editingId && (
                  <button type="button" className="btn btn-secondary" onClick={resetTeamForm}>
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          <h3>Team List</h3>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Team Name</th>
                  <th>Description</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {teams.length > 0 ? (
                  teams.map(team => (
                    <tr key={team.id}>
                      <td>{team.name}</td>
                      <td>{team.description}</td>
                      <td>
                        <div className="action-buttons">
                          <button
                            className="btn btn-small btn-primary"
                            onClick={() => handleEditTeam(team)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-small btn-danger"
                            onClick={() => handleDeleteTeam(team.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" style={{ textAlign: 'center' }}>
                      No teams found. Add your first team above.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Vendors View */}
      {viewMode === 'vendors' && (
        <div>
          <div className="form-container">
            <h3>{editingId ? 'Edit Vendor' : 'Add New Vendor'}</h3>
            <form onSubmit={handleVendorSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Vendor Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={vendorForm.name}
                    onChange={handleVendorChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Contact</label>
                  <input
                    type="text"
                    name="contact"
                    value={vendorForm.contact}
                    onChange={handleVendorChange}
                  />
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={vendorForm.email}
                    onChange={handleVendorChange}
                  />
                </div>

                <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                  <label>Address</label>
                  <input
                    type="text"
                    name="address"
                    value={vendorForm.address}
                    onChange={handleVendorChange}
                  />
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  {editingId ? 'Update Vendor' : 'Add Vendor'}
                </button>
                {editingId && (
                  <button type="button" className="btn btn-secondary" onClick={resetVendorForm}>
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          <h3>Vendor List</h3>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Contact</th>
                  <th>Email</th>
                  <th>Address</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {vendors.length > 0 ? (
                  vendors.map(vendor => (
                    <tr key={vendor.id}>
                      <td>{vendor.name}</td>
                      <td>{vendor.contact}</td>
                      <td>{vendor.email}</td>
                      <td>{vendor.address}</td>
                      <td>
                        <div className="action-buttons">
                          <button
                            className="btn btn-small btn-primary"
                            onClick={() => handleEditVendor(vendor)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-small btn-danger"
                            onClick={() => handleDeleteVendor(vendor.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" style={{ textAlign: 'center' }}>
                      No vendors found. Add your first vendor above.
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

export default Customers;
