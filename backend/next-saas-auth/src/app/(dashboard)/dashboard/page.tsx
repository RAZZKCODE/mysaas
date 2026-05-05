export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl">
          <h3 className="text-slate-400 text-sm font-medium mb-1">Total Revenue</h3>
          <p className="text-2xl font-bold text-white">$0.00</p>
        </div>
        <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl">
          <h3 className="text-slate-400 text-sm font-medium mb-1">Paid Amount</h3>
          <p className="text-2xl font-bold text-emerald-400">$0.00</p>
        </div>
        <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl">
          <h3 className="text-slate-400 text-sm font-medium mb-1">Pending Amount</h3>
          <p className="text-2xl font-bold text-amber-400">$0.00</p>
        </div>
      </div>

      <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-12 text-center">
        <p className="text-slate-500">Welcome to your dashboard! Start adding revenue data to see your analytics here.</p>
      </div>
    </div>
  )
}
