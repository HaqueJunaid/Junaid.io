import { ArrowDown } from 'lucide-react'
import React from 'react'

const Hero = () => {
  return (
    <div className='w-full min-h-fit lg:h-screen relative px-6'>
        <span className='lg:absolute text-[3rem] lg:text-[240px] lg:left-18 lg:top-1/2 mt-40 lg:-mt-28 -translate-y-1/2 block'>Full-stack</span>
        <span className='lg:absolute text-[3rem] lg:text-[240px] lg:right-18 lg:top-1/2 -translate-y-1/2 block lg:mt-28'>Developer</span>
        <div className='hidden lg:flex items-center opacity-50 gap-2 absolute left-1/2 bottom-10 -translate-x-1/2 text-lg animate-bounce transition-all'>Scroll Down <ArrowDown size={20} /></div>
    </div>
  )
}

export default Hero