import { ArrowRight } from 'lucide-react'
import Button from './Button'
import {socialLinks} from "../../constants/SocialLinks"

const Page2 = () => {
    return (
        <div className='w-full h-fit lg:min-h-screen relative p-6 lg:p-18'>
            <img src={"./second.webp"} className='block lg:hidden size-30 border-3 border-foreground rounded-full overflow-hidden object-cover mb-4 lg:mb-0'  />
            <h2 className='text-2xl lg:text-7xl lg:leading-25 font-light text-foreground/50'>My goal is to <span className='font-bold italic text-foreground'>write maintainable, clean and understandable code</span> to process development was enjoyable</h2>
            <button className='flex items-center mt-12 lg:mt-30 gap-3 lg;gap-8'>
                <span className='inline-block bg-background dark:bg-foreground text-background font-bold italic text-md lg:text-5xl tracking-tight lg:px-35 px-12 lg:py-8 py-4 rounded-full'>Projects</span>
                <span className='bg-background dark:bg-foreground text-background font-bold italic lg:text-5xl tracking-tight size-14 lg:size-26 rounded-full flex items-center justify-center'><ArrowRight className='lg:size-14' /></span>
            </button>

            {/* Social Links */}
            <h2 className='mt-18 lg:mt-50 text-2xl lg:text-6xl font-bold'>../Social Links</h2>
            <div className='mt-6 lg:mt-18 flex gap-4 lg:gap-8 flex-wrap'>
                {
                    socialLinks.map((link) => (
                        <Button key={link.icon + link.label} icon={link.icon} label={link.label} />
                    ))
                }                
            </div>
        </div>
    )
}

export default Page2