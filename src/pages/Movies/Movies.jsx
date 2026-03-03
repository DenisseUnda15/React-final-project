import React, { useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


const Movies = () => {
  const navigate =useNavigate();
  const [data, setData] = useState({
    Title:"",
    Poster:"",
    Year:"",
  });

  useEffect( ()=> {
     axios.get(`https://www.omdbapi.com/?apikey=8894c38&s=potter`)
     .then(res =>{
      setData(res.data);
     })
    .catch (error => { 
      console.error('Error fetching data:', error);
    });
  },[]);
  if (!data) return <div>Loading...</div>;

 // const [movie, setMovie] = useState({
 //   Title:"",
 //   Poster:"",
 //   Year:"",
 // });
 

 // async function fetchMovies() {
   // try{
   // const resp = await axios.get(`https://www.omdbapi.com/?apikey=8894c38&s=potter`);
   // setMovie(resp.data);
   // } catch (error) { console.error('Error fetching data:', error);}
  //
  //}
  //useEffect(()=>{
  // fetchMovies();  
 // },[])
  
  return (
    <>
    <div className="movie-page">
      <button id='movie-btn' onClick={()=> {navigate('/')}}><FontAwesomeIcon icon={faArrowLeft}/> Back</button>
      <div className='movie'>
        <div className='movie__poster'>
          <div className='movie__poster--skeleton'></div>
        </div>
        <div className='movie__title'>
          <div className='movie__title--skeleton'></div>
        </div>
      </div> 
       <div className='movie' >
          <div className='movie__poster'>{data.Poster}</div>
            <p className='movie__title'>{data.Title}</p>
            <p> movie</p>
       </div>
    </div>
    </>
  )
  }

export default Movies;