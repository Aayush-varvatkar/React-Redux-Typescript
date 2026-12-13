import React from 'react'
import Logo from './Logo'
import Button from './Button'

const Navbar = () => {
    return (
        <div className='flex justify-between w-full pt-8 pb-4 px-15'>
            <Logo />
            <Button />
        </div>
    )
}

export default Navbar