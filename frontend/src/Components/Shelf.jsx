// The animated bookshelf on the login / signup pages.
// Each book is just a coloured box with a different height.
const books = [
  { height: 150, color: 'bg-red-800' },
  { height: 190, color: 'bg-amber-500' },
  { height: 130, color: 'bg-stone-300' },
  { height: 170, color: 'bg-sky-900' },
  { height: 200, color: 'bg-purple-900' },
  { height: 140, color: 'bg-emerald-600' },
  { height: 180, color: 'bg-red-700' },
  { height: 155, color: 'bg-amber-600' },
  { height: 190, color: 'bg-sky-800' },
];

const Shelf = () => {
  return (
    <div>
      {/* overflow-hidden hides the books until they rise up into view */}
      <div className='flex items-end gap-1 overflow-hidden pt-4'>
        {books.map((book, i) => (
          <div
            key={i}
            className={`rise w-8 rounded-t ${book.color} transition-transform duration-300 hover:-translate-y-3`}
            style={{ height: book.height, animationDelay: `${i * 100}ms` }}
          />
        ))}
      </div>
      {/* the wooden shelf */}
      <div className='h-3 bg-amber-900 rounded-sm'></div>
    </div>
  );
};

export default Shelf;
