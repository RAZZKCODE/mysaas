'use client'

import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { LogOut } from 'lucide-react'

export default function LogoutButton() {
  const router = useRouter()
  const supabase = createClient()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  return (
    <button 
      onClick={handleLogout} 
      className="flex items-center gap-3 px-4 py-3 w-full text-left rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-400/10 transition-all"
    >
      <LogOut size={20} />
      Logout
    </button>
  )
}
