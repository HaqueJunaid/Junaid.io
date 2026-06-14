import { ArrowLeft, ArrowRight } from "lucide-react"

const Page3 = () => {
  return (
    <div className='w-full h-fit lg:min-h-screen relative p-6 lg:p-18'>
      <div className="w-full h-6xl lg:h-180 rounded-4xl overflow-hidden relative group">
        <img src={"https://img.freepik.com/premium-vector/vibrant-red-orange-neon-abstract-wallpaper-with-flowing-light-energetic-glow_1308603-311.jpg?semt=ais_hybrid&w=740&q=80"} className="w-full h-full object-cover" />
        <div className="w-full h-[90%] lg:h-0 group-hover:h-3/4 transition-all duration-300 ease-in-out bg-black/60 absolute left-0 bottom-0 px-3 py-3 lg:group-hover:px-14 lg:group-hover:py-10">
          <h2 className="text-md lg:text-6xl font-bold opacity-100 lg:opacity-0 group-hover:opacity-100 transition-all duration-300 ease-in-out lg:w-3/4 lg:leading-20">The simple example of node-js application</h2>
          <p className="text-foreground/80 mt-2 lg:mt-10 text-xs lg:text-3xl lg:w-3/4">I’ve built production-ready e-commerce web application’s backend using node-js, express and mongoose</p>
          <button className='flex items-center mt-2 lg:mt-15 gap-2 lg:gap-5'>
            <span className='inline-block bg-background dark:bg-foreground text-background font-bold italic text-xs lg:text-3xl tracking-tight px-4 py-2 lg:px-25 lg:py-6 rounded-full'>Projects</span>
            <span className='bg-background dark:bg-foreground text-background font-bold italic text-5xl tracking-tight size-8 lg:size-22 rounded-full flex items-center justify-center'><ArrowRight className='size-4 lg:size-14' /></span>
          </button>
        </div>
      </div>
      <div className="flex items-center justify-center mt-8 lg:mt-14 gap-6 lg:gap-10">
        <button className="size-12 lg:size-20 border lg:border-2 border-foreground/30 rounded-full flex items-center justify-center cursor-pointer hover:bg-background dark:hover:bg-foreground group transition-all duration-300 ease-in-out">
          <ArrowLeft className="group-hover:text-background transition-all duration-300 ease-in-out" />
        </button>
        <div className="flex items-center justify-center gap-2">
          <span className="size-3 inline-block border border-foreground/50 rounded-full" />
          <span className="size-3 inline-block border border-foreground bg-foreground rounded-full" />
          <span className="size-3 inline-block border border-foreground/50 rounded-full" />
        </div>
        <button className="size-12 lg:size-20 border lg:border-2 border-foreground/30 rounded-full flex items-center justify-center cursor-pointer hover:bg-background dark:hover:bg-foreground group transition-all duration-300 ease-in-out">
          <ArrowRight className="group-hover:text-background transition-all duration-300 ease-in-out" />
        </button>
      </div>
    </div>
  )
}

export default Page3