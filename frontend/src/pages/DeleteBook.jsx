import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Backbutton from '../Components/Backbutton.jsx';
import Spinner from '../Components/Spinner.jsx';

const DeleteBook = () => {

  const [loading,setLoading] = useState(false);
  const navigate = useNavigate();
  const {id} = useParams();


  const handleDeleteBook =()=>{
    setLoading(true);
    axios.delete(`http://localhost:5555/books/${id}`)
    .then((response)=>{
      setLoading(false);
      navigate('/');

    })
    .catch((err)=>{
      setLoading(false);
      console.log("delete error" ,err);
    })
  }

  return (
     <div className='p-4'>
      <Backbutton />
      <h1 className='text-3xl my-4'>Delete Book</h1>
      {loading ? <Spinner /> : ''}
      <div className='flex flex-col items-center border-2 border-sky-400 rounded-xl w-[600px] p-8 mx-auto'>
        <h3 className='text-2xl'>Are You Sure You want to delete this book?</h3>

        <button
          className='p-4 bg-red-600 text-white m-8 w-full'
          onClick={handleDeleteBook}
        >
          Yes, Delete it
        </button>
      </div>
    </div>
  )
}

export default DeleteBook
