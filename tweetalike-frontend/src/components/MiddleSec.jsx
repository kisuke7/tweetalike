import React from 'react'
import { Input } from "@/components/ui/input"
import { Button } from './ui/button'
const MiddleSec = () => {
  return (
    <div className='w-full flex flex-col justify-center items-center pt-20' >
      <div className='text-11xl font-extrabold text-center  mb-0' style={{fontFamily: 'var(--font-staatliches)'}}>
        Capture Any Writing Style
      </div>
      <div className='text-2xl text-center mt-5 mb-10 w-150 italic mt-0' style={{fontFamily: 'var(--font-funnel)'}}>
        "enter your fav x account and get a tweet like it"
      </div>
      <div className='text-3xl text-center mt-5 mb-10 w-150' style={{fontFamily: 'var(--font-funnel)'}}>
          <Input className="h-16" placeholder="enter the @ of your fav x account "/>
          <Button className='h-16 ml-5 bg-black text-white hover:bg-gray-800 mt-10 w-150 ml-0 text-center ' >
            enter
          </Button>
      </div>
    </div>
  )
}

export default MiddleSec