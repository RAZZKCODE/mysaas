import { useContext, useMemo } from 'react';
import { DataContext } from '../context/DataContext';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { IndianRupee, Film, Users, CheckCircle, Clock } from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, colorClass }) => (
  <div className="glass-card p-6 rounded-2xl flex items-start gap-4 hover:-translate-y-1 transition-transform duration-300">
    <div className={`p-3 rounded-xl ${colorClass}`}>
      <Icon size={24} className="text-white" />
    </div>
    <div>
      <h3 className="text-slate-400 text-sm font-medium mb-1">{title}</h3>
      <p className="text-2xl font-bold text-white">{value}</p>
    </div>
  </div>
);

const Dashboard = () => {
  const { entries } = useContext(DataContext);

  const stats = useMemo(() => {
    let totalRevenue = 0;
    let totalReels = 0;
    let paidRevenue = 0;
    let pendingRevenue = 0;
    const clients = new Set();

    entries.forEach(entry => {
      totalRevenue += Number(entry.revenue);
      totalReels += Number(entry.total_reels);
      clients.add(entry.client_name);
      
      if (entry.payment_status === 'Paid') {
        paidRevenue += Number(entry.revenue);
      } else {
        pendingRevenue += Number(entry.revenue);
      }
    });

    return {
      totalRevenue,
      totalReels,
      totalClients: clients.size,
      paidRevenue,
      pendingRevenue
    };
  }, [entries]);

  // Prepare data for charts
  const clientData = useMemo(() => {
    const data = {};
    entries.forEach(e => {
      data[e.client_name] = (data[e.client_name] || 0) + Number(e.revenue);
    });
    return Object.keys(data)
      .map(key => ({ name: key, revenue: data[key] }))
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);
  }, [entries]);

  const paymentData = [
    { name: 'Paid', value: stats.paidRevenue, color: '#10b981' }, // emerald-500
    { name: 'Pending', value: stats.pendingRevenue, color: '#f59e0b' } // amber-500
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <StatCard title="Total Revenue" value={`₹${stats.totalRevenue.toLocaleString()}`} icon={IndianRupee} colorClass="bg-blue-500 shadow-lg shadow-blue-500/30" />
        <StatCard title="Paid Revenue" value={`₹${stats.paidRevenue.toLocaleString()}`} icon={CheckCircle} colorClass="bg-emerald-500 shadow-lg shadow-emerald-500/30" />
        <StatCard title="Pending Revenue" value={`₹${stats.pendingRevenue.toLocaleString()}`} icon={Clock} colorClass="bg-amber-500 shadow-lg shadow-amber-500/30" />
        <StatCard title="Total Reels" value={stats.totalReels} icon={Film} colorClass="bg-purple-500 shadow-lg shadow-purple-500/30" />
        <StatCard title="Total Clients" value={stats.totalClients} icon={Users} colorClass="bg-pink-500 shadow-lg shadow-pink-500/30" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass-card p-6 rounded-2xl lg:col-span-2">
          <h3 className="text-lg font-medium text-white mb-6">Top Clients by Revenue</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={clientData}>
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value}`} />
                <Tooltip 
                  cursor={{ fill: '#334155', opacity: 0.4 }}
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#f8fafc' }}
                />
                <Bar dataKey="revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-6 rounded-2xl">
          <h3 className="text-lg font-medium text-white mb-6">Revenue Status</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={paymentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {paymentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="rgba(0,0,0,0)" />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#f8fafc' }}
                  formatter={(value) => `₹${value}`}
                />
                <Legend verticalAlign="bottom" height={36} wrapperStyle={{ fontSize: '14px', color: '#cbd5e1' }}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
