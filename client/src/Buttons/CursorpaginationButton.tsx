import React from 'react'
interface Props{
  setNextCursor:React.Dispatch<React.SetStateAction<string>>,
  nextCursorId:string
}

function CursorpaginationButton({setNextCursor, nextCursorId}:Props) {

  const pagnationNext = ()=>{
    setNextCursor(nextCursorId)
  }

  return (
    <button onClick={()=>pagnationNext()}>NEXT</button>
  )
}

export default CursorpaginationButton
