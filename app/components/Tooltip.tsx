import React from 'react'

const Tooltip = ({label} : {label: String}) => {
    return (
        <span className='pointer-events-none absolute -top-12 left-1/2 z-10 inline-flex max-w-max -translate-x-1/2 whitespace-nowrap rounded-sm bg-background px-3 py-2 text-xs text-foreground opacity-0 transition-all duration-300 ease-in-out group-hover:opacity-100 group-hover:-translate-y-1 border border-foreground/30'>
            {label}
        </span>
    )
}

export default Tooltip