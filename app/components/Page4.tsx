const Page4 = () => {
    return (
        <div className='w-full min-h-screen relative p-6 md:p-18'>
            <h2 className='mt-14 lg:mt-50 text-2xl lg:text-6xl font-bold'>../About me</h2>
            <h2 className='text-2xl lg:text-6xl lg:leading-20 font-light mt-6 md:mt-16 text-foreground/50'>Hello! I’m Junaid Haque, I’m a <span className="font-light italic text-foreground">full-stack developer.</span> More then <span className="font-light italic text-foreground">3 Years</span> of experience</h2>
            <div className="flex items-center justify-center mt-10 lg:mt-24 rounded-4xl overflow-hidden relative">
                <img src={"./First.jpeg"} className="w-full h-full object-cover" />
            </div>
        </div>
    )
}

export default Page4