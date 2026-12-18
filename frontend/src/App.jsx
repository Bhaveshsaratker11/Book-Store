import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import CreateBook from './pages/CreateBook.jsx';
import DeleteBook from './pages/DeleteBook.jsx';
import ShowBook from './pages/ShowBook.jsx';
import EditBook from './pages/EditBook.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import Private from './Components/Private.jsx';

const App = () => {
  return (
    <Routes>
      {/* public pages */}
      <Route path='/login' element={<Login />} />
      <Route path='/signup' element={<Signup />} />

      {/* private pages: <Private> sends you to /login if you are not logged in */}
      <Route path='/' element={<Private><Home /></Private>} />
      <Route path='/books/create' element={<Private><CreateBook /></Private>} />
      <Route path='/books/details/:id' element={<Private><ShowBook /></Private>} />
      <Route path='/books/edit/:id' element={<Private><EditBook /></Private>} />
      <Route path='/books/delete/:id' element={<Private><DeleteBook /></Private>} />
    </Routes>
  );
};

export default App;
