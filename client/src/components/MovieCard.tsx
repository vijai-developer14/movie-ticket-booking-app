import { useQuery, useQueryClient } from '@tanstack/react-query'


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
  nextCursor:string,
  limit:number,
  setNextCursorId:React.Dispatch<React.SetStateAction<string>>
}

function MovieCard({nextCursor, limit, setNextCursorId}: Props) {
  
  const queryClient = useQueryClient()
  const {data, isLoading} = useQuery({
    queryKey:['movie-lists', nextCursor, limit],
    queryFn: ()=>{
      return fetch(`http://localhost:3000/api/movies/get-movies?cursor=${nextCursor}&limit=${limit}`).then((res)=> 
        res.json()
      )

    }
  })

  if(data){
    setNextCursorId(data.pagination.nextCursor)
  }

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
