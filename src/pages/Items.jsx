import { useState, useEffect } from 'react';
import { getItems, saveItems } from '../utils/storage';

function Items() {
  const [items, setItems] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    unit: 'pcs',
    hsn: '',
    purchaseRate: '',
    sellingRate: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setItems(getItems());
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const itemsData = getItems();

    if (editingId !== null) {
      // Update existing item
      const updatedItems = itemsData.map(item =>
        item.id === editingId ? { ...formData, id: editingId } : item
      );
      saveItems(updatedItems);
      setEditingId(null);
    } else {
      // Add new item
      const newItem = {
        ...formData,
        id: Date.now()
      };
      saveItems([...itemsData, newItem]);
    }

    resetForm();
    loadData();
  };

  const handleEdit = (item) => {
    setFormData(item);
    setEditingId(item.id);
  };

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this item?')) {
      const itemsData = getItems();
      const updatedItems = itemsData.filter(item => item.id !== id);
      saveItems(updatedItems);
      loadData();
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      unit: 'pcs',
      hsn: '',
      purchaseRate: '',
      sellingRate: ''
    });
    setEditingId(null);
  };

  // Filter items based on search
  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (item.description && item.description.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="page">
      <h2>Items / Products</h2>

      {/* Item Form */}
      <div className="form-container">
        <h3>{editingId ? 'Edit Item' : 'Add New Item'}</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Item Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Product name"
                required
              />
            </div>

            <div className="form-group">
              <label>Unit *</label>
              <select
                name="unit"
                value={formData.unit}
                onChange={handleInputChange}
                required
              >
                <option value="pcs">Pieces (pcs)</option>
                <option value="kg">Kilogram (kg)</option>
                <option value="gm">Gram (gm)</option>
                <option value="ltr">Liter (ltr)</option>
                <option value="ml">Milliliter (ml)</option>
                <option value="box">Box</option>
                <option value="dozen">Dozen</option>
                <option value="meter">Meter</option>
                <option value="feet">Feet</option>
              </select>
            </div>

            <div className="form-group">
              <label>HSN Code</label>
              <input
                type="text"
                name="hsn"
                value={formData.hsn}
                onChange={handleInputChange}
                placeholder="HSN/SAC code"
              />
            </div>

            <div className="form-group">
              <label>Purchase Rate</label>
              <input
                type="number"
                name="purchaseRate"
                value={formData.purchaseRate}
                onChange={handleInputChange}
                placeholder="0.00"
                step="0.01"
              />
            </div>

            <div className="form-group">
              <label>Selling Rate</label>
              <input
                type="number"
                name="sellingRate"
                value={formData.sellingRate}
                onChange={handleInputChange}
                placeholder="0.00"
                step="0.01"
              />
            </div>

            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label>Description</label>
              <input
                type="text"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Product description"
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              {editingId ? 'Update Item' : 'Add Item'}
            </button>
            {editingId && (
              <button type="button" className="btn btn-secondary" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Search */}
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Search items..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: '10px',
            width: '100%',
            maxWidth: '400px',
            border: '1px solid #ddd',
            borderRadius: '4px',
            fontSize: '1rem'
          }}
        />
      </div>

      {/* Items List */}
      <h3>Product List ({filteredItems.length} items)</h3>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Item Name</th>
              <th>Description</th>
              <th>Unit</th>
              <th>HSN Code</th>
              <th>Purchase Rate</th>
              <th>Selling Rate</th>
              <th>Margin</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredItems.length > 0 ? (
              filteredItems.map(item => {
                const purchaseRate = parseFloat(item.purchaseRate) || 0;
                const sellingRate = parseFloat(item.sellingRate) || 0;
                const margin = sellingRate - purchaseRate;
                const marginPercent = purchaseRate > 0 ? ((margin / purchaseRate) * 100).toFixed(2) : 0;

                return (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>{item.description}</td>
                    <td>{item.unit}</td>
                    <td>{item.hsn}</td>
                    <td>₹{purchaseRate.toFixed(2)}</td>
                    <td>₹{sellingRate.toFixed(2)}</td>
                    <td>
                      <span
                        style={{
                          color: margin >= 0 ? '#27ae60' : '#e74c3c',
                          fontWeight: '600'
                        }}
                      >
                        ₹{margin.toFixed(2)} ({marginPercent}%)
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="btn btn-small btn-primary"
                          onClick={() => handleEdit(item)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-small btn-danger"
                          onClick={() => handleDelete(item.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="8" style={{ textAlign: 'center' }}>
                  {searchTerm
                    ? 'No items match your search.'
                    : 'No items found. Add your first product above.'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Items;
