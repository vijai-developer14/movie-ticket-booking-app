import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react';

// ==================
interface Movies{
    movie_id:number,
    title:string,
    language:string,
    duration_mins:number,
    rating:number,
    release_date:Date
}

interface Props{
  nextCursor:number,
  limit:number
}

function MovieCard({nextCursor, limit}: Props) {
  
  const queryClient = useQueryClient()
  const {data, isLoading} = useQuery({
    queryKey:['ml', nextCursor, limit],
    queryFn: ()=>{
      return fetch(`http://localhost:3000/api/movies/get-movies?cursor=8&limit=${limit}`).then((res)=> 
        res.json()
      )

    }
  })


  return (
    <>
    {isLoading ? <p>loading...</p>
      :
      data.data.map((x:Movies)=>(
        <li key={x.movie_id}>
          <img/>
          <p>{x.movie_id}</p>
          <p><strong>{x.title}</strong></p>
          <p>{x.language}</p>
          <p>{x.rating}</p>
        </li>
        ))
      }
      {/* <button onClick={()=>queryClient.clear()}>log out</button> */}
    </>
  )
}

export default MovieCard
