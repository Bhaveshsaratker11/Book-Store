import { Navigate } from 'react-router-dom';
import { getToken } from '../auth';
import Navbar from './Navbar';

// Wraps every private page: no token = go to login, otherwise show navbar + the page
const Private = ({ children }) => {
  if (!getToken()) {
    return <Navigate to='/login' />;
  }

  return (
    <>
      <Navbar />
      <div className='max-w-6xl mx-auto p-6 fade-in'>{children}</div>
    </>
  );
};

export default Private;
