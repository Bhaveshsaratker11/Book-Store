import { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import Backbutton from '../Components/Backbutton';
import Spinner from '../Components/Spinner';
import { authHeader } from '../auth';

// one row of the details card
const Row = ({ label, value }) => (
  <div className='flex justify-between gap-6 py-3 border-b border-stone-200'>
    <span className='text-stone-500'>{label}</span>
    <span className='font-medium text-right break-all'>{value}</span>
  </div>
);

const ShowBook = () => {
  const [book, setBook] = useState({});
  const [loading, setLoading] = useState(false);
  const { id } = useParams();

  useEffect(() => {
    setLoading(true);
    axios
      .get(`http://localhost:5555/books/${id}`, authHeader())
      .then((response) => {
        setBook(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, [id]);

  return (
    <div>
      <Backbutton />
      <h1 className='font-serif text-4xl font-bold my-4'>Show Book</h1>

      {loading ? (
        <Spinner />
      ) : (
        <div className='bg-white rounded-xl shadow max-w-xl p-6 pop'>
          <Row label='Title' value={book.title} />
          <Row label='Author' value={book.author} />
          <Row label='Publish Year' value={book.publishYear} />
          <Row label='Created' value={new Date(book.createdAt).toLocaleString()} />
          <Row label='Last updated' value={new Date(book.updatedAt).toLocaleString()} />
        </div>
      )}
    </div>
  );
};

export default ShowBook;
