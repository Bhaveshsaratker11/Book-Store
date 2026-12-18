import { Link } from 'react-router-dom';
import { useState } from 'react';
import { BiShow } from 'react-icons/bi';
import { AiOutlineEdit } from 'react-icons/ai';
import { BsInfoCircle } from 'react-icons/bs';
import { MdOutlineDelete } from 'react-icons/md';
import BookModal from './BookModal';

// cover colours, each book gets one based on the length of its title
const colors = ['bg-emerald-800', 'bg-red-800', 'bg-sky-900', 'bg-amber-600', 'bg-purple-900'];

const BookSingleCard = ({ book, index }) => {
  const [showModal, setShowModal] = useState(false);
  const color = colors[book.title.length % colors.length];

  return (
    // each card fades in a little after the previous one
    <div className='fade-in' style={{ animationDelay: `${Math.min(index, 10) * 60}ms` }}>
      {/* the book cover: left border = the spine, lifts up on hover */}
      <div
        className={`${color} text-white h-56 p-4 rounded-r-lg border-l-8 border-black/30 shadow-md flex flex-col justify-between transition duration-300 hover:-translate-y-2 hover:shadow-xl`}
      >
        <div>
          <h2 className='font-serif text-xl font-bold'>{book.title}</h2>
          <p className='text-sm opacity-80 mt-1'>{book.author}</p>
        </div>
        <p className='text-sm opacity-70'>{book.publishYear}</p>
      </div>

      <div className='flex justify-between items-center mt-3 px-2'>
        <BiShow className='text-2xl text-sky-800 cursor-pointer hover:scale-125 transition' onClick={() => setShowModal(true)} />
        <Link to={`/books/details/${book._id}`}>
          <BsInfoCircle className='text-xl text-green-800 hover:scale-125 transition' />
        </Link>
        <Link to={`/books/edit/${book._id}`}>
          <AiOutlineEdit className='text-xl text-yellow-600 hover:scale-125 transition' />
        </Link>
        <Link to={`/books/delete/${book._id}`}>
          <MdOutlineDelete className='text-xl text-red-600 hover:scale-125 transition' />
        </Link>
      </div>

      {showModal && <BookModal book={book} onClose={() => setShowModal(false)} />}
    </div>
  );
};

export default BookSingleCard;
