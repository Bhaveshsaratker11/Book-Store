import { AiOutlineClose } from 'react-icons/ai';

// popup with the book details. Clicking the dark background closes it.
const BookModal = ({ book, onClose }) => {
  return (
    <div className='fixed inset-0 z-50 bg-black/60 flex justify-center items-center p-4' onClick={onClose}>
      <div
        className='pop bg-white rounded-xl p-6 w-full max-w-md relative'
        onClick={(e) => e.stopPropagation()} // clicks inside should not close it
      >
        <AiOutlineClose className='absolute right-4 top-4 text-2xl cursor-pointer text-red-700' onClick={onClose} />

        <h2 className='font-serif text-3xl font-bold pr-8'>{book.title}</h2>
        <p className='text-stone-600 mt-1'>by {book.author}</p>
        <p className='mt-4'>Published: {book.publishYear}</p>
        <p className='mt-1 text-sm text-stone-500 break-all'>ID: {book._id}</p>
      </div>
    </div>
  );
};

export default BookModal;
