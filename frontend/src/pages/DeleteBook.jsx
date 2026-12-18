import { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Backbutton from '../Components/Backbutton';
import Spinner from '../Components/Spinner';
import { authHeader } from '../auth';

const DeleteBook = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { id } = useParams();

  const handleDeleteBook = () => {
    setLoading(true);
    axios
      .delete(`http://localhost:5555/books/${id}`, authHeader())
      .then(() => {
        setLoading(false);
        navigate('/');
      })
      .catch((err) => {
        console.log(err);
        setError('Could not delete the book, please try again');
        setLoading(false);
      });
  };

  return (
    <div>
      <Backbutton />
      <h1 className='font-serif text-4xl font-bold my-4'>Delete Book</h1>
      {loading && <Spinner />}

      <div className='bg-white rounded-xl shadow max-w-xl p-8 pop'>
        <h3 className='text-2xl'>Are you sure you want to delete this book?</h3>
        <p className='text-stone-600 mt-2'>This cannot be undone.</p>
        {error && <p className='bg-red-100 text-red-800 px-3 py-2 rounded mt-4'>{error}</p>}

        <div className='flex gap-3 mt-6'>
          <button className='bg-red-700 text-white px-6 py-2 rounded hover:bg-red-800 transition active:scale-95' onClick={handleDeleteBook}>
            Yes, delete it
          </button>
          <Link to='/' className='border border-stone-300 px-6 py-2 rounded hover:bg-stone-100 transition'>
            Cancel
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DeleteBook;
