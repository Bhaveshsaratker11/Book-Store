import axios from 'axios';
import React, { useEffect } from 'react'
import { useState } from 'react'
import Backbutton from '../Components/Backbutton';
import Spinner from '../Components/Spinner';
import { useNavigate, useParams } from 'react-router-dom';




const EditBook = () => {
  const [title, setTilte] = useState('');
  const [author, setAuthor] = useState('');
  const [publishYear, setPublishYear] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const {id} = useParams();
  useEffect(()=>{
    setLoading(true);
    axios.get(`http://localhost:5555/books/${id}`)
    .then((response)=>{
      setAuthor(response.data.author);
      setPublishYear(response.data.publishYear);
      setTilte(response.data.title);
    })
    .catch((err)=>{
      setLoading(false);
      console.log("edit book error", err);
    })
  },[])
  const handleEditBook = () => {
    const data = {
      title,
      author,
      publishYear
    };
    setLoading(true)
    axios.put(`http://localhost:5555/books/${id}`, data)
      .then(() => {
        setLoading(false);
        navigate('/');
      })
      .catch((error) => {
        alert("an error occurs please check console")
        console.log(error)
      })
  }
  return (
    <div className='p-4'>
      <Backbutton />
      <h1 className='text-3xl my-4'> Edit Book</h1>
      {loading ? <Spinner /> : ''}
      <div className='flex flex-col border-2 border-sky-400 rounded-xl w-[600px] p-4 mx-auto'>
        <div className='my-4'>
          <label className='text-xl mr-4 text-gray-500'>Title</label>
          <input
            type='text'
            value={title}
            onChange={(e) => setTilte(e.target.value)}
            className='border-2 border-gray-500 px-4 py-2 w-full' />
        </div>
        <div className='my-4'>
          <label className='text-xl mr-4 text-gray-500'>Author</label>
          <input
            type='text'
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className='border-2 border-gray-500 px-4 py-2 w-full' />
        </div>
        <div className='my-4'>
          <label className='text-xl mr-4 text-gray-500'>publish  Year</label>
          <input
            type='text'
            value={publishYear}
            onChange={(e) => setPublishYear(e.target.value)}
            className='border-2 border-gray-500 px-4 py-2 w-full' />
        </div>
        <button className='p-2 bg-sky-300 m-8' onClick={handleEditBook}>save</button>
      </div>
    </div>
  )
}

export default EditBook;
