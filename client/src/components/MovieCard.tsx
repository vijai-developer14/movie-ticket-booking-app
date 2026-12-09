import React, { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'

// ==================
interface Movies{
    movie_id:number,
    title:string,
    language:string,
    duration_mins:number,
    rating:number,
    release_date:Date
}

function MovieCard() {

  const {data, isLoading} = useQuery({
    queryKey:['movie-lists'],
    queryFn: ()=>{
      return fetch(`http://localhost:3000/api/movies/get-movies?cursor=5&limit=5`).then((res)=> res.json())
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
      }
    </>
  )
}

export default MovieCard
