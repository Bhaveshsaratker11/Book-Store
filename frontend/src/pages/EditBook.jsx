import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import Backbutton from '../Components/Backbutton';
import Spinner from '../Components/Spinner';
import { authHeader } from '../auth';

const inputClass = 'border border-stone-300 rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-emerald-600';

const EditBook = () => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [publishYear, setPublishYear] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { id } = useParams(); // the book id from the URL

  // load the current values into the form
  useEffect(() => {
    setLoading(true);
    axios
      .get(`http://localhost:5555/books/${id}`, authHeader())
      .then((response) => {
        setTitle(response.data.title);
        setAuthor(response.data.author);
        setPublishYear(response.data.publishYear);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setError('Could not load this book');
        setLoading(false);
      });
  }, [id]);

  const handleEditBook = () => {
    if (!title || !author || !publishYear) {
      setError('Please fill all fields');
      return;
    }

    setLoading(true);
    setError('');

    axios
      .put(`http://localhost:5555/books/${id}`, { title, author, publishYear }, authHeader())
      .then(() => {
        setLoading(false);
        navigate('/');
      })
      .catch((err) => {
        console.log(err);
        setError('Could not save your changes, please try again');
        setLoading(false);
      });
  };

  return (
    <div>
      <Backbutton />
      <h1 className='font-serif text-4xl font-bold my-4'>Edit Book</h1>
      {loading && <Spinner />}

      <div className='bg-white rounded-xl shadow max-w-xl p-6 space-y-4 pop'>
        {error && <p className='bg-red-100 text-red-800 px-3 py-2 rounded'>{error}</p>}

        <div>
          <label className='block mb-1 font-medium'>Title</label>
          <input type='text' value={title} onChange={(e) => setTitle(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className='block mb-1 font-medium'>Author</label>
          <input type='text' value={author} onChange={(e) => setAuthor(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className='block mb-1 font-medium'>Publish Year</label>
          <input type='text' value={publishYear} onChange={(e) => setPublishYear(e.target.value)} className={inputClass} />
        </div>

        <button className='bg-emerald-800 text-white px-6 py-2 rounded hover:bg-emerald-900 transition active:scale-95' onClick={handleEditBook}>
          Save
        </button>
      </div>
    </div>
  );
};

export default EditBook;
