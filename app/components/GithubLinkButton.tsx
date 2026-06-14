import { RiArrowRightUpLine, RiGithubFill } from '@remixicon/react'
import Link from 'next/link'
import React from 'react'
import Tooltip from './Tooltip'

const GithubLinkButton = () => {
  return (
    <div className='hidden lg:flex items-center justify-center absolute -right-120 top-2/3'>
      <Link href='/' className='relative size-22 border-2 border-foreground/30 bg-background rounded-full flex items-center justify-center hover:z-50 group'>
        <RiGithubFill size={25} className='group-hover:scale-120 text-foreground/30 group-hover:text-foreground transition-all duration-300 ease-in-out' />
        <Tooltip label='View on Github'/>
      </Link>

      <Link href='/' className='relative size-36 border-2 border-foreground/30 bg-foreground hover:text-foreground hover:bg-background text-background rounded-full flex items-center justify-center -ml-8 transition-all duration-300 ease-in-out group'>
        <RiArrowRightUpLine size={55} className='group-hover:scale-120 transition-all duration-300 ease-in-out' />
        <Tooltip label='Open Link' />
      </Link>
    </div>
  )
}

export default GithubLinkButton