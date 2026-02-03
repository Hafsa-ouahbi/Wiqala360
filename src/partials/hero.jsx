import React from 'react';
import { WiStars } from "react-icons/wi";
import { FaPlay } from "react-icons/fa";
import { useState, useEffect } from "react";

const Hero = () => {
        return (
            <div className='bg-bg h-screen flex flex-col items-center justify-center text-center '>
                <div className='flex flex-col gap-4 items-center  '>
                    <div className='bg-hafsa/25 text-xs px-2 py-1 rounded-3xl w-fit font-bold text-hafsa flex items-center gap-1 text-center '>
                        <WiStars size={25} />
                        <p > PORTFOLIO  SHOWCASE  2026</p>
                    </div>
                    <div className='flex flex-col'>
                        <h1 className='font-bold text-7xl text-hafsa'>Notre Travail Parle </h1>
                        {/* the clip is to clip the background to the shape of the text */}
                        <span className='bg-gradient-to-r from-[#0798ff] via-[#08426c] to-[#000000] bg-clip-text text-transparent font-bold text-7xl'>Pour Nous.</span>
                    </div>
                    <p className='text-gray-700'>Wiqala360 : L'agence full-stack qui transforme vos <br /> investissements en succés digitaux mesurables.</p>
                    <div className='flex gap-3'>
                        <button className=' bg-[#0e74bc] hover:bg-[#0b5fa0]  text-white px-6 py-2 rounded-xl font-semibold shadow-md transition-colors duration-300  '>Explores nos services</button>
                        <button className='flex items-center gap-1 bg-white text-[#0e74bc] px-6 py-2 rounded-xl font-semibold shadow-md hover:bg-gray-100 transition-all duration-300'><FaPlay /> <p className='text-black'>Notre Showreel</p></button>
                    </div>
                    <div className='flex gap-38 pt-8'>
                        <div><span className='text-2xl font-bold text-hafsa'>100+</span><p className='text-xs text-gray-400 font-bold'>Projets Réalisés</p></div>
                        <div><span className='text-2xl font-bold text-hafsa'>50+</span><p className='text-xs text-gray-400 font-bold'>Clients Satisfaits</p></div>
                        <div><span className='text-2xl font-bold text-hafsa'>8</span><p className='text-xs text-gray-400 font-bold'>Services Full-Stack</p></div>
                        <div><span className='text-2xl font-bold text-hafsa'>24/7</span><p className='text-xs text-gray-400 font-bold'>Support Disponible</p></div>
                    </div>
                </div>
            </div>
        );
    };

    export default Hero;