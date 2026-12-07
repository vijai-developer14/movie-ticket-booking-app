import React from 'react'
import Movieslider from '../components/Movieslider';

function Home() {
  return (
    <div>
      <header className='header_bg'>
        <p>BOOK MY SHOW</p>
        <button>Sign in</button>
      </header>
      <section>
        <Movieslider/>
      </section>
    </div>
  )
}

export default Home
