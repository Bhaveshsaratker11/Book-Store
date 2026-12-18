import { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../Components/AuthLayout';
import { saveLogin } from '../auth';

const inputClass = 'border border-stone-300 rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-emerald-600';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();

    // simple checks before calling the server
    if (!name || !email || !password) {
      setError('Please fill all fields');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    setError('');

    axios
      .post('http://localhost:5555/auth/signup', { name, email, password })
      .then((response) => {
        saveLogin(response.data); // signing up also logs you in
        navigate('/');
      })
      .catch((err) => {
        setError(err.response?.data?.message || 'Cannot reach the server');
        setLoading(false);
      });
  };

  return (
    <AuthLayout>
      <h1 className='font-serif text-4xl font-bold'>Create your account</h1>
      <p className='text-stone-600 mt-2'>Start your own bookshelf.</p>

      <form onSubmit={handleSignup} className='mt-8 space-y-4'>
        {error && <p className='bg-red-100 text-red-800 px-3 py-2 rounded'>{error}</p>}

        <div>
          <label className='block mb-1 font-medium'>Name</label>
          <input type='text' value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className='block mb-1 font-medium'>Email</label>
          <input type='email' value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className='block mb-1 font-medium'>Password</label>
          <input type='password' value={password} onChange={(e) => setPassword(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className='block mb-1 font-medium'>Confirm password</label>
          <input type='password' value={confirm} onChange={(e) => setConfirm(e.target.value)} className={inputClass} />
        </div>

        <button
          type='submit'
          disabled={loading}
          className='w-full bg-emerald-800 text-white py-2 rounded hover:bg-emerald-900 transition active:scale-95 disabled:opacity-60'
        >
          {loading ? 'Creating account…' : 'Create account'}
        </button>
      </form>

      <p className='mt-6 text-stone-600'>
        Already have an account?{' '}
        <Link to='/login' className='text-emerald-800 font-semibold hover:underline'>Log in</Link>
      </p>
    </AuthLayout>
  );
};

export default Signup;
