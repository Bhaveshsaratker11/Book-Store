import { Link } from 'react-router-dom';
import { AiOutlineEdit } from 'react-icons/ai';
import { BsInfoCircle } from 'react-icons/bs';
import { MdOutlineDelete } from 'react-icons/md';

const BooksTable = ({ books }) => {
  return (
    <table className='w-full bg-white rounded-lg overflow-hidden shadow fade-in'>
      <thead className='bg-emerald-900 text-white'>
        <tr>
          <th className='p-3 text-left'>No</th>
          <th className='p-3 text-left'>Title</th>
          <th className='p-3 text-left max-md:hidden'>Author</th>
          <th className='p-3 text-left max-md:hidden'>Publish Year</th>
          <th className='p-3'>Operations</th>
        </tr>
      </thead>
      <tbody>
        {books.map((book, index) => (
          <tr key={book._id} className='border-t border-stone-200 hover:bg-emerald-50 transition'>
            <td className='p-3'>{index + 1}</td>
            <td className='p-3'>{book.title}</td>
            <td className='p-3 max-md:hidden'>{book.author}</td>
            <td className='p-3 max-md:hidden'>{book.publishYear}</td>
            <td className='p-3'>
              <div className='flex justify-center gap-x-4'>
                <Link to={`/books/details/${book._id}`}>
                  <BsInfoCircle className='text-xl text-green-800' />
                </Link>
                <Link to={`/books/edit/${book._id}`}>
                  <AiOutlineEdit className='text-xl text-yellow-600' />
                </Link>
                <Link to={`/books/delete/${book._id}`}>
                  <MdOutlineDelete className='text-xl text-red-600' />
                </Link>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default BooksTable;
