import React from 'react'

const Button = ({ icon, label }: { icon: React.Component | any, label: String }) => {
    return (
        <button className='group hover:bg-foreground dark:hover:bg-foreground text-background hover:text-foreground dark:text-foreground dark:hover:text-background font-light text-md lg:text-3xl tracking-tight px-6 py-2 lg:px-30 lg:py-8 rounded-full border lg:border-2 border-background dark:border-foreground flex items-center gap-2 lg:gap-5 transition-all duration-300 ease-in-out cursor-pointer'>
            {icon}
            <span>{label}</span>
        </button>
    )
}

export default Button