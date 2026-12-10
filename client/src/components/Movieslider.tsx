import { useState } from "react";
import CursorpaginationButton from "../Buttons/CursorpaginationButton";
import MovieCard from "./MovieCard";

function Movieslider() {
  const [nextCursor, setNextCursor] = useState<number>(8)
  const [limit, setLimit] = useState<number>(5)
  return (
    <div>
      <ul>
        <MovieCard nextCursor={nextCursor} limit={limit}/>
      </ul>
      <CursorpaginationButton nextCursor={nextCursor}/>
    </div>
  )
}

export default Movieslider
