import React from 'react';
import ServicesCards from '../components/services';

const Services = () => {
    return (
        <div>
            <div className='flex flex-col items-center gap-6 pt-20 text-center  '>
                <button className='bg-hafsa/20  hover:bg-hafsa/40  text-hafsa px-6 py-2 rounded-4xl font-semibold shadow-md transition-colors duration-300 '>NOS SERVICES</button>
                <h1 className='text-5xl font-bold'>Un Écosystème Complet Pour <br />Votre Croissance</h1>
                <p className='text-gray-500 text-xl'>Des solutions intégrées et personnalisées qui couvrent tous les aspects de votre transformation digitale</p>
            </div>
            <div>
                <ServicesCards />
            </div>
        </div>
    );
};

export default Services;