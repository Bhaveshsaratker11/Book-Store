import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { MdOutlineAddBox } from 'react-icons/md';
import Spinner from '../Components/Spinner';
import BooksTable from '../Components/home/BooksTable';
import BooksCard from '../Components/home/BooksCard';
import { authHeader, logout } from '../auth';

const Home = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showType, setShowType] = useState('card');
  const navigate = useNavigate();

  // runs once when the page opens: get all books from the backend
  useEffect(() => {
    setLoading(true);
    axios
      .get('http://localhost:5555/books', authHeader())
      .then((response) => {
        setBooks(response.data.data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
        // 401 = token is missing or expired, so log in again
        if (error.response?.status === 401) {
          logout();
          navigate('/login');
        }
      });
  }, []);

  // the active button is green, the other one is grey
  const buttonClass = (type) =>
    `px-4 py-1 rounded-lg transition ${showType === type ? 'bg-emerald-800 text-white' : 'bg-stone-200 hover:bg-stone-300'}`;

  return (
    <div>
      <div className='flex justify-between items-center'>
        <h1 className='font-serif text-4xl font-bold'>Books List</h1>
        <Link to='/books/create'>
          <MdOutlineAddBox className='text-emerald-800 text-5xl hover:scale-110 transition' />
        </Link>
      </div>

      <div className='flex gap-x-3 my-6'>
        <button className={buttonClass('card')} onClick={() => setShowType('card')}>Cards</button>
        <button className={buttonClass('table')} onClick={() => setShowType('table')}>Table</button>
      </div>

      {loading ? (
        <Spinner />
      ) : books.length === 0 ? (
        <p className='text-stone-600'>No books yet. Click the + button to add your first book.</p>
      ) : showType === 'table' ? (
        <BooksTable books={books} />
      ) : (
        <BooksCard books={books} />
      )}
    </div>
  );
};

export default Home;
