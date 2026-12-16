import { useQuery } from '@tanstack/react-query'
import BookTicket from './BookTicket'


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
  setNextCursorId:React.Dispatch<React.SetStateAction<string>>,
  setPrev:React.Dispatch<React.SetStateAction<boolean>>
}

function MovieCard({nextCursor, limit, setNextCursorId, setPrev}: Props) {
  
  const {data, isLoading} = useQuery({
    queryKey:['movie-lists', nextCursor, limit],
    queryFn: ()=>{
      return fetch(`http://localhost:3000/api/movies/get-movies?cursor=${nextCursor}&limit=${limit}`).then((res)=> 
        res.json()
      )

    }
  })

  if(data){
    if(data.pagination.nextCursor !== 1)
      setNextCursorId(data.pagination.nextCursor)
    else{
      setPrev(false)
    }
  }

  return (
    <>
    {isLoading ? <p>loading...</p>
      :
      data.data.map((x:Movies)=>(
        <li key={x.movie_id} className='movieCardBg'>
          <img/>
          {/* <p>{x.movie_id}</p> */}
          <p className='movieTitle'>{x.title}</p>
          <p className='movieLang'>Languages: {x.language}</p>
          <p className='movieRating'>Rating: {x.rating}</p>
          <BookTicket/>
        </li>
        ))
      }
      {/* <button onClick={()=>queryClient.clear()}>log out</button> */}
    </>
  )
}

export default MovieCard
