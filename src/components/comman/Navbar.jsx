import React from 'react';
import { NAVBAR_LIST } from '../../utils/helper';
import Button from './Button';

const Navbar = () => {
    return (
        <header className='px-3 pt-6.5 pb-[25.42px] bg-white'>
            <nav className='max-w-382.5 w-full mx-auto flex items-center justify-between'>
                <img src="/assets/citodex.webp" className='md:w-[308.94px] w-[167.78px] md:h-[56.58px] h-[30.73px] cursor-pointer' alt="citodex" />

                <input type="checkbox" hidden id='menu-checkbox' className='menu-checkbox relative z-10' />
                <label for="menu-checkbox" className='flex flex-col items-center justify-center gap-1 relative cursor-pointer z-10 lg:hidden'>

                    <span className='w-6 h-1 bg-black rounded-sm flex'></span>
                    <span className='w-6 h-1 bg-black rounded-sm flex'></span>
                    <span className='w-6 h-1 bg-black rounded-sm flex'></span>
                </label>
                <div className='nav flex max-md:flex-col transition-all duration-300 items-center flex-col gap-12'>
                    <ul className='nav-menu flex items-center gap-15'>
                        {NAVBAR_LIST.map((item, index) => (
                            <a href={item.link} key={index}><li className='font-normal text-[20px] leading-[130%] text-charcoal-gray hover:text-midnight-blue hover:font-bold hover:underline transition-all duration-300'>{item.title}</li></a>
                        ))}
                    </ul>
                    <Button btn={"Request A Demo"} className={"px-6 py-4.25 rounded-2xl border-bright-blue text-bright-blue text-[20px] lg:hidden hover:text-white hover:bg-bright-blue cursor-pointer"} />
                </div>
                    <Button btn={"Request A Demo"} className={"px-6 py-4.25 rounded-2xl border-bright-blue text-bright-blue text-[20px] max-lg:hidden hover:text-white hover:bg-bright-blue cursor-pointer transition-all duration-500"} />
            </nav>
        </header>
    )
}

export default Navbar