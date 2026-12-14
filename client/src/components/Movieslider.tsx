import { useState } from "react";
import CursorpaginationButton from "../Buttons/CursorpaginationButton";
import MovieCard from "./MovieCard";

function Movieslider() {
  const [nextCursor, setNextCursor] = useState<string>('')
  const [limit, setLimit] = useState<number>(5)
  const [nextCursorId, setNextCursorId] = useState<string>('')
  const [showPrev, setPrev] = useState<boolean>(true)
  return (
    <div>
      <ul>
        <MovieCard nextCursor={nextCursor}  limit={limit} 
        setNextCursorId={setNextCursorId} setPrev={setPrev}/>
      </ul>
      <CursorpaginationButton setNextCursor={setNextCursor} 
      nextCursorId={nextCursorId} showPrev={showPrev}/>
    </div>
  )
}

export default Movieslider
