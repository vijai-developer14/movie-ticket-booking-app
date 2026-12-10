import React from 'react'
interface Props{
  setNextCursor:React.Dispatch<React.SetStateAction<string>>
}
function CursorpaginationButton({setNextCursor}:Props) {
  return (
    <button onClick={()=>setNextCursor((prev)=>prev+5)}>NEXT</button>
  )
}

export default CursorpaginationButton
