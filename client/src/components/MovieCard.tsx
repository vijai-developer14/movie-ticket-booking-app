import React from 'react'
import { useQuery } from '@tanstack/react-query'

function MovieCard() {

  const {data, isLoading} = useQuery({
    queryKey:['movie-lists'],
    queryFn:  ()=>{
      return fetch('http://localhost:3000/api/movies/get-movies').then((res)=>res.json())
    }
  })
  return (
    <>
    {isLoading ? <p>loading...</p>
      :
      data.map((x:any)=>(
        <li>
          <img/>
          <p>{x.title}</p>
          <p>{x.language}</p>
          <p>{x.rating}</p>
        </li>
        ))
      // console.log(data)
      }
    </>
  )
}

export default MovieCard
