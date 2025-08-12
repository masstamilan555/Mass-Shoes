import React from 'react';

import Headerlogo from "../assets/images/cover.png";
import { navLinks } from '../constants';
import { hamburger } from '../assets/icons';

const Navbar = () => {
  return (
    <header className='padding-x py-8 absolute z-10 w-full' >
        <nav className='flex justify-between items-center max-container'>
            <a href="/" className=' -ml-10'><img src={ Headerlogo } alt="logo" width={200} height={30}/></a>
            <ul className='flex-1 flex justify-center items-center gap-16 max-lg:hidden'>
                {navLinks.map(item =>(<li className='hover:underline' key={item.label}><a href={item.href} className='font-montserrat leading-normal text-lg text-gray-500  hover:text-coral-red hover:font-bold'>{item.label}</a></li>))}

            </ul>
            <div className='hidden max-lg:block'>
                <img src={hamburger} width={25} height={25} />
            </div>
        </nav>
    </header>
  )
}

export default Navbar;