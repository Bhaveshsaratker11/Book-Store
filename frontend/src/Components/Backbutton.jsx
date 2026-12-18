import { BsArrowLeft } from 'react-icons/bs';
import { Link } from 'react-router-dom';

const Backbutton = ({ destination = '/' }) => {
  return (
    <Link to={destination} className='inline-flex items-center gap-2 text-emerald-900 hover:underline'>
      <BsArrowLeft /> Back
    </Link>
  );
};

export default Backbutton;
