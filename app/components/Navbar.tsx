'use-client'
import Link from 'next/link'
import { Sun } from 'lucide-react'

const Navbar = () => {
    return (
        <nav className='absolute z-100 left-0 top-0 w-full px-6 py-4 md:px-18 md:py-8 flex items-center justify-between'>
            <Link href='/'>
                <h2 className='text-xl font-bold'>Junaid.io</h2>
            </Link>
            <div className='flex items-center gap-4 md:gap-6'>
                <Sun className='size-5 md:size-8' />
                <div className='flex flex-col gap-2 md:gap-3'>
                    <div className='w-8 md:w-12 h-px md:h-0.5 bg-foreground rounded-full' />
                    <div className='w-8 md:w-12 h-px md:h-0.5 bg-foreground rounded-full' />
                </div>
            </div>
        </nav>
    )
}

export default Navbar