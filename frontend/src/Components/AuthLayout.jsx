import Shelf from './Shelf';

// Page layout shared by Login and Signup: green panel on the left, form on the right
const AuthLayout = ({ children }) => {
  return (
    <div className='min-h-screen flex flex-col md:flex-row'>
      <div className='bg-emerald-900 text-white p-8 md:w-1/2 flex flex-col justify-between gap-8'>
        <h2 className='font-serif text-2xl font-bold'>BookStore</h2>
        <div className='hidden md:block'>
          <h1 className='font-serif text-5xl leading-tight'>Every book you own, on one shelf.</h1>
          <p className='mt-4 text-emerald-100'>Add, edit and find your books in seconds.</p>
        </div>
        <Shelf />
      </div>

      <div className='flex-1 flex items-center justify-center p-8'>
        <div className='w-full max-w-sm fade-in'>{children}</div>
      </div>
    </div>
  );
};

export default AuthLayout;
