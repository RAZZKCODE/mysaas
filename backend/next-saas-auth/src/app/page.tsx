import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-full h-full bg-blue-500/10 rounded-full blur-3xl"></div>
      
      <div className="relative z-10 text-center space-y-6 max-w-2xl">
        <div className="w-16 h-16 rounded-2xl bg-blue-500 mx-auto flex items-center justify-center font-bold text-2xl text-white shadow-xl shadow-blue-500/40 mb-8">R</div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-500 bg-clip-text text-transparent">
          Reel Revenue Tracker
        </h1>
        <p className="text-xl text-slate-400">
          The ultimate SaaS dashboard to track your video earnings, client payments, and growth metrics.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
          <Link 
            href="/signup" 
            className="px-8 py-4 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold text-lg shadow-lg shadow-blue-500/25 transition-all hover:-translate-y-1 w-full sm:w-auto"
          >
            Get Started for Free
          </Link>
          <Link 
            href="/login" 
            className="px-8 py-4 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl font-bold text-lg transition-all w-full sm:w-auto"
          >
            Sign In
          </Link>
        </div>
      </div>

      <div className="mt-24 relative z-10 border border-slate-800 bg-slate-900/40 p-1 rounded-2xl max-w-4xl w-full shadow-2xl">
        <div className="bg-slate-950 rounded-xl overflow-hidden aspect-video flex items-center justify-center border border-slate-800">
           <p className="text-slate-600 font-medium">Dashboard Preview Coming Soon</p>
        </div>
      </div>
    </div>
  )
}
