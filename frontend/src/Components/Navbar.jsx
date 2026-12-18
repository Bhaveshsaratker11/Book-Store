import { Link, useNavigate } from 'react-router-dom';
import { getUserName, logout } from '../auth';

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className='bg-emerald-900 text-white'>
      <div className='max-w-6xl mx-auto px-6 py-3 flex justify-between items-center'>
        <Link to='/' className='font-serif text-2xl font-bold'>BookStore</Link>
        <div className='flex items-center gap-4'>
          <span className='hidden sm:block'>Hi, {getUserName()}</span>
          <button
            onClick={handleLogout}
            className='border border-white/50 px-3 py-1 rounded hover:bg-white hover:text-emerald-900 transition'
          >
            Log out
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
