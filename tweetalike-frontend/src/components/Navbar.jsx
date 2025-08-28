import React from 'react'

const Navbar = () => {
  return (
    <div style={{fontFamily: 'var(--font-funnel)'}} className='w-full flex justify-between items-center border-b-1 mr-10 border-gray-300' >
        <div className='text-3xl font-bold p-2 pl-10' >
            tweetalike
        </div>
        <div className='p-2 pr-10'>
            Sign In / Register
        </div>
    </div>
  )
}

export default Navbar