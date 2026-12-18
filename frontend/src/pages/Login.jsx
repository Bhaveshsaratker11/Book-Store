import { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../Components/AuthLayout';
import { saveLogin } from '../auth';

const inputClass = 'border border-stone-300 rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-emerald-600';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault(); // stop the page from reloading

    if (!email || !password) {
      setError('Please enter your email and password');
      return;
    }

    setLoading(true);
    setError('');

    axios
      .post('http://localhost:5555/auth/login', { email, password })
      .then((response) => {
        saveLogin(response.data); // keep the token in localStorage
        navigate('/');
      })
      .catch((err) => {
        setError(err.response?.data?.message || 'Cannot reach the server');
        setLoading(false);
      });
  };

  return (
    <AuthLayout>
      <h1 className='font-serif text-4xl font-bold'>Welcome back</h1>
      <p className='text-stone-600 mt-2'>Log in to see your books.</p>

      <form onSubmit={handleLogin} className='mt-8 space-y-4'>
        {error && <p className='bg-red-100 text-red-800 px-3 py-2 rounded'>{error}</p>}

        <div>
          <label className='block mb-1 font-medium'>Email</label>
          <input type='email' value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className='block mb-1 font-medium'>Password</label>
          <input type='password' value={password} onChange={(e) => setPassword(e.target.value)} className={inputClass} />
        </div>

        <button
          type='submit'
          disabled={loading}
          className='w-full bg-emerald-800 text-white py-2 rounded hover:bg-emerald-900 transition active:scale-95 disabled:opacity-60'
        >
          {loading ? 'Logging in…' : 'Log in'}
        </button>
      </form>

      <p className='mt-6 text-stone-600'>
        New here?{' '}
        <Link to='/signup' className='text-emerald-800 font-semibold hover:underline'>Create an account</Link>
      </p>
    </AuthLayout>
  );
};

export default Login;
