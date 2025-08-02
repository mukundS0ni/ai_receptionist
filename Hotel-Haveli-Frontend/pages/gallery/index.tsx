// src/pages/index.tsx
import Gallery from '@/components/Homepage/Gallery';
import ParticleComponent from '@/components/ParticleComponent';
import Link from 'next/link';
import React from 'react';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col mt-8">
        {/* <ParticleComponent/> */}
        <p className='flex flex-row items-center justify-center w-full mt-20 mb-4 text-4xl font-bold underline sm:mb-0'>Gallery</p>
        <div className="hidden mt-4 sm:block">
      <div className='flex flex-row items-center justify-center gap-3 sm:w-full px-80'>
        <hr className="h-1 mx-auto my-4 bg-gray-900 border-0 rounded sm:w-full md:my-10 dark:bg-gray-700"></hr>
        <img src='/logo.jpg' className='rounded-full w-14 h-14' />
        <hr className="h-1 mx-auto my-4 bg-gray-900 border-0 rounded sm:w-full md:my-10 dark:bg-gray-700"></hr>
      </div>
      </div>
        <Gallery/>
    </div>
  );
};

export default Home;
