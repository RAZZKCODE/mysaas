import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Navbar = ({ title }) => {
  const { user } = useContext(AuthContext);

  return (
    <div className="h-16 border-b border-slate-800 glass-card sticky top-0 z-10 flex items-center justify-between px-6">
      <h2 className="text-lg font-medium text-slate-200">{title}</h2>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-sm font-medium border border-slate-600">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <span className="text-sm font-medium text-slate-300 hidden sm:block">{user?.name}</span>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
