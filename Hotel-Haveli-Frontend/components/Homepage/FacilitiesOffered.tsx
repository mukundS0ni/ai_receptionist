import React, { useEffect, useState } from 'react';
import PlaceCard from '../PlaceCard';
import { FaChevronLeft } from "react-icons/fa";
import { FaChevronRight } from "react-icons/fa";
import Link from 'next/link';

const places = [
  { name: 'Big Banquet Hall', image: '/hall12.jpg' },
  { name: 'Swimming Pool (upcoming)', image: '/pool.jpg' },
  { name: 'Lawn Area', image: '/LawnArea.jpg' },
  { name: 'Children Play Area', image: '/childrenPlay.jpg' },
];

const FacilitiesOffered = () => {
  const [startIndex, setStartIndex] = useState(0);
  const [isMobileView, setIsMobileView] = useState(typeof window !== 'undefined' && window.innerWidth <= 600);

  const handleResize = () => {
    setIsMobileView(window.innerWidth <= 600); // Adjust the breakpoint as needed
  };

  useEffect(() => {
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);


  return (
    <div className='flex flex-col items-center justify-center w-full h-full gap-4 mt-10'>
      <p className='text-xl font-bold sm:text-4xl'>Our Facilities</p>
      <div className="hidden w-full mb-4 sm:block">
      <div className='flex flex-row items-center justify-center gap-3 sm:w-full px-80'>
        <hr className="h-1 mx-auto my-4 bg-gray-900 border-0 rounded sm:w-full md:my-10 dark:bg-gray-700"></hr>
        <img src='/logo.jpg' className='w-10 h-10 rounded-full' />
        <hr className="h-1 mx-auto my-4 bg-gray-900 border-0 rounded sm:w-full md:my-10 dark:bg-gray-700"></hr>
      </div>
      </div>
      <div className='flex flex-row w-full px-2 sm:pb-10 sm:px-10'>
        <div className={`flex ${isMobileView ? 'flex-wrap' : 'flex-row'} w-full gap-3 mb-4`}>
        < div className='flex flex-row gap-2'>
        <Link href={"/contact"}>
                      <PlaceCard name={places[0].name} image={places[0].image} />
            </Link>            
            <Link href={"/contact"}>
                      <PlaceCard name={places[1].name} image={places[1].image} />
            </Link>     
            </div>       
            <div className='flex flex-row gap-2'>
            <Link href={"/contact"}>
                      <PlaceCard name={places[2].name} image={places[2].image} />
            </Link>            
            <Link href={"/contact"}>
                      <PlaceCard name={places[3].name} image={places[3].image} />
            </Link>
            </div>
        </div>
      </div>
    </div>
  );
};

export default FacilitiesOffered;
