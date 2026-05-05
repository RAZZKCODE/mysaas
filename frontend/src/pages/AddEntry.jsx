import { useState, useContext } from 'react';
import { DataContext } from '../context/DataContext';
import { useNavigate } from 'react-router-dom';

const AddEntry = () => {
  const { addEntry } = useContext(DataContext);
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    entry_date: new Date().toISOString().split('T')[0],
    client_name: '',
    source_url: '',
    total_reels: '',
    rate: '',
    payment_status: 'Pending'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const revenue = (Number(formData.total_reels) || 0) * (Number(formData.rate) || 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addEntry(formData);
    navigate('/data');
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="glass-card rounded-2xl p-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-2">Add New Entry</h2>
          <p className="text-slate-400">Log your newly delivered reels and track earnings.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Entry Date</label>
              <input 
                type="date" 
                name="entry_date"
                value={formData.entry_date}
                onChange={handleChange}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Client / Agency Name</label>
              <input 
                type="text" 
                name="client_name"
                value={formData.client_name}
                onChange={handleChange}
                placeholder="e.g. Acme Corp"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Source Sheet URL (Optional)</label>
            <input 
              type="url" 
              name="source_url"
              value={formData.source_url}
              onChange={handleChange}
              placeholder="https://docs.google.com/..."
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Total Reels Count</label>
              <input 
                type="number" 
                name="total_reels"
                value={formData.total_reels}
                onChange={handleChange}
                min="1"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Rate Per Reel (₹)</label>
              <input 
                type="number" 
                name="rate"
                value={formData.rate}
                onChange={handleChange}
                min="0"
                step="0.01"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-800">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Payment Status</label>
              <select 
                name="payment_status"
                value={formData.payment_status}
                onChange={handleChange}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
              >
                <option value="Pending">Pending</option>
                <option value="Paid">Paid</option>
              </select>
            </div>
            
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4 flex flex-col justify-center">
              <span className="text-sm text-blue-400 font-medium mb-1">Calculated Revenue</span>
              <span className="text-2xl font-bold text-white">₹{revenue.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button 
              type="submit" 
              className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-lg font-medium transition-colors shadow-lg shadow-blue-500/20"
            >
              Save Entry
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEntry;
