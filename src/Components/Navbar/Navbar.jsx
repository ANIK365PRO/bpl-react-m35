import React from 'react';
import dollerImg from '../../assets/dollar_1.png';
import logoImg from '../../assets/logo.png'

const Navbar = ({coins}) => {
    return (
        
       <div className='w-full bg-base-100 sticky top-0 z-10 shadow-sm shadow-pink-400'>
             <div className="navbar  container mx-auto ">
                <div className="flex-none mr-2">
                <img src={logoImg} alt="" />
                </div>
                <div className="flex-1">
                    <a className="btn-ghost text-3xl font-black text-pink-500">BPL</a>
                </div>
                <div className="flex">
                <span>${coins} coins</span>
                    <img className='ml-2' src={dollerImg} alt="" />
                </div>
            </div>


       </div>
    );
};

export default Navbar;