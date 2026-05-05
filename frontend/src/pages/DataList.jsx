import { useState, useContext, useMemo } from 'react';
import { DataContext } from '../context/DataContext';
import { format } from 'date-fns';
import { Search, Download, Trash2, Edit2, X } from 'lucide-react';

const DataList = () => {
  const { entries, deleteEntry, updateEntry } = useContext(DataContext);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [editingEntry, setEditingEntry] = useState(null);

  const filteredEntries = useMemo(() => {
    return entries.filter(entry => {
      const matchesSearch = entry.client_name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'All' || entry.payment_status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [entries, searchTerm, statusFilter]);

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateEntry(editingEntry.id, editingEntry);
      setEditingEntry(null);
    } catch (err) {
      console.error('Failed to update entry', err);
    }
  };

  const handleExportCSV = () => {
    const headers = ['Date', 'Client', 'Source URL', 'Reels', 'Rate', 'Revenue', 'Status'];
    const csvContent = [
      headers.join(','),
      ...filteredEntries.map(e => 
        `"${format(new Date(e.entry_date), 'yyyy-MM-dd')}","${e.client_name}","${e.source_url || ''}",${e.total_reels},${e.rate},${e.revenue},"${e.payment_status}"`
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'reel_revenue_data.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="glass-card p-6 rounded-2xl flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search clients..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-10 pr-4 py-2.5 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
          />
        </div>
        
        <div className="flex items-center gap-4 w-full md:w-auto">
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
          >
            <option value="All">All Statuses</option>
            <option value="Paid">Paid</option>
            <option value="Pending">Pending</option>
          </select>
          
          <button 
            onClick={handleExportCSV}
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white px-4 py-2.5 rounded-lg transition-colors"
          >
            <Download size={18} />
            <span className="hidden sm:inline">Export CSV</span>
          </button>
        </div>
      </div>

      <div className="glass-card rounded-2xl overflow-hidden border border-slate-800">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900/50 border-b border-slate-800">
                <th className="p-4 text-sm font-medium text-slate-400">Date</th>
                <th className="p-4 text-sm font-medium text-slate-400">Client</th>
                <th className="p-4 text-sm font-medium text-slate-400">Reels</th>
                <th className="p-4 text-sm font-medium text-slate-400">Rate</th>
                <th className="p-4 text-sm font-medium text-slate-400">Revenue</th>
                <th className="p-4 text-sm font-medium text-slate-400">Status</th>
                <th className="p-4 text-sm font-medium text-slate-400 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEntries.length === 0 ? (
                <tr>
                  <td colSpan="7" className="p-8 text-center text-slate-500">No entries found</td>
                </tr>
              ) : (
                filteredEntries.map(entry => (
                  <tr key={entry.id} className="border-b border-slate-800/50 hover:bg-slate-800/20 transition-colors">
                    <td className="p-4 text-sm text-slate-300">
                      {format(new Date(entry.entry_date), 'MMM dd, yyyy')}
                    </td>
                    <td className="p-4 text-sm font-medium text-white">
                      {entry.source_url ? (
                        <a href={entry.source_url} target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">
                          {entry.client_name}
                        </a>
                      ) : (
                        entry.client_name
                      )}
                    </td>
                    <td className="p-4 text-sm text-slate-300">{entry.total_reels}</td>
                    <td className="p-4 text-sm text-slate-300">₹{Number(entry.rate).toFixed(2)}</td>
                    <td className="p-4 text-sm font-medium text-white">₹{Number(entry.revenue).toFixed(2)}</td>
                    <td className="p-4 text-sm">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${
                        entry.payment_status === 'Paid' 
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                          : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                      }`}>
                        {entry.payment_status}
                      </span>
                    </td>
                    <td className="p-4 text-sm flex items-center justify-end gap-2">
                      <button 
                        onClick={() => {
                          // Format date correctly for the input[type="date"]
                          const formattedDate = new Date(entry.entry_date).toISOString().split('T')[0];
                          setEditingEntry({ ...entry, entry_date: formattedDate });
                        }}
                        className="p-2 text-slate-400 hover:text-blue-400 hover:bg-blue-400/10 rounded-lg transition-colors"
                        title="Edit Entry"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button 
                        onClick={() => deleteEntry(entry.id)}
                        className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                        title="Delete Entry"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Modal */}
      {editingEntry && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-card max-w-2xl w-full rounded-2xl p-6 relative border border-slate-700 shadow-2xl">
            <button 
              onClick={() => setEditingEntry(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg transition-colors"
            >
              <X size={20} />
            </button>
            <h3 className="text-xl font-bold text-white mb-6">Edit Entry</h3>
            
            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Entry Date</label>
                  <input 
                    type="date" 
                    value={editingEntry.entry_date}
                    onChange={(e) => setEditingEntry({...editingEntry, entry_date: e.target.value})}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Client Name</label>
                  <input 
                    type="text" 
                    value={editingEntry.client_name}
                    onChange={(e) => setEditingEntry({...editingEntry, client_name: e.target.value})}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Source URL</label>
                <input 
                  type="url" 
                  value={editingEntry.source_url || ''}
                  onChange={(e) => setEditingEntry({...editingEntry, source_url: e.target.value})}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Total Reels</label>
                  <input 
                    type="number" 
                    min="1"
                    value={editingEntry.total_reels}
                    onChange={(e) => setEditingEntry({...editingEntry, total_reels: e.target.value})}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Rate Per Reel (₹)</label>
                  <input 
                    type="number" 
                    min="0" step="0.01"
                    value={editingEntry.rate}
                    onChange={(e) => setEditingEntry({...editingEntry, rate: e.target.value})}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Payment Status</label>
                  <select 
                    value={editingEntry.payment_status}
                    onChange={(e) => setEditingEntry({...editingEntry, payment_status: e.target.value})}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Paid">Paid</option>
                  </select>
                </div>
                <div className="flex flex-col justify-end">
                   <div className="text-sm text-slate-400 mb-1">Calculated Revenue</div>
                   <div className="text-xl font-bold text-white">
                     ₹{((Number(editingEntry.total_reels) || 0) * (Number(editingEntry.rate) || 0)).toFixed(2)}
                   </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-6 mt-4 border-t border-slate-800">
                <button 
                  type="button" 
                  onClick={() => setEditingEntry(null)} 
                  className="px-6 py-2.5 rounded-lg font-medium text-slate-300 hover:bg-slate-800 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-lg font-medium transition-colors shadow-lg shadow-blue-500/20"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataList;
