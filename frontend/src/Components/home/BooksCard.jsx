import BookSingleCard from './BookSingleCard.jsx';

const BooksCard = ({ books }) => {
  return (
    <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6'>
      {books.map((book, index) => (
        <BookSingleCard key={book._id} book={book} index={index} />
      ))}
    </div>
  );
};

export default BooksCard;
