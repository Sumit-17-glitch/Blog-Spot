import React from 'react'

function Button(
    {children,
    type = 'Button',
    bgColor = 'bg-blue-500',
    textColor = 'text-white',
    className = '',
    ...props}
) {
    return (
        <button className={`px-4 py-2 rounded-xl ${bgColor} ${textColor} ${className} ${props}`} {...props}>
            {children}
        </button>
    )
}

export default Button;