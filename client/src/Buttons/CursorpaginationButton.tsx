import React from 'react'
interface Props{
  setNextCursor:React.Dispatch<React.SetStateAction<string>>,
  nextCursorId:string,
  showPrev:boolean
}

function CursorpaginationButton({setNextCursor, nextCursorId, showPrev}:Props) {

  const pagnationNext = ()=>{
    
    setNextCursor(nextCursorId)
  }

  return (
    <>
      {
        showPrev ? <button onClick={()=>pagnationNext()}> NEXT </button> 
        : <button>Next</button>
      }
    </>
      
    
  )
}

export default CursorpaginationButton
