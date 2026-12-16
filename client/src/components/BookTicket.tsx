import React, { useState } from 'react'

function BookTicket() {
    const [filter, setFilter] = useState();
    const [location, setLocation] = useState();
  return (
    <button className='btBtn'>Book Ticket</button>
  )
}

export default BookTicket