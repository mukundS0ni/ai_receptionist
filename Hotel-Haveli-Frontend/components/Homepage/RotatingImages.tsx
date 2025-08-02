import Link from 'next/link';
import React, { useEffect, useState } from 'react';

const images = [
    '/pool.jpg',
    '/Location/1 (7).jpeg',
    '/Location/1 (14).jpeg',
    '/1.jpg',
  ];

const RotatingImages = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    const handlePrev = () => {
        setActiveIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
      };
    
      const handleNext = () => {
        setActiveIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
      };
    
      useEffect(() => {
        const interval = setInterval(() => {
          handleNext();
        }, 10000);
    
        return () => clearInterval(interval);
      }, [activeIndex]);
    return (
        <div id="controls-carousel" className="relative w-full" data-carousel="static">
            <div className="relative w-full h-[16rem] overflow-hidden rounded-lg md:h-[600px] mt-14">
            <div className="flex flex-col items-center justify-center h-full p-40 text-center sm:items-start ">
                    <h2 className="z-10 text-xl sm:text-6xl text-center font-bold text-yellow-300 w-[200px]">THE&nbsp;HAWELI RESORT</h2>
                    <div className='flex flex-col sm:gap-2 sm:flex-row'>
                    <button className='z-10 w-[180px] p-2 border border-gray-500 bg-yellow-300 rounded-xl font-bold text-xl mt-4 hover:bg-yellow-400'>
                    <Link href={"/booking"}>
                        Book Room
                    </Link></button>
                    <button className='z-10 w-[180px] p-2 border border-gray-500 bg-yellow-300 rounded-xl font-bold text-xl mt-2 sm:mt-4 hover:bg-yellow-400'>
                    <Link href={"/contact"}>
                        Book Resort 
                    </Link></button>
                        {/* <button className='z-10 w-[180px] p-2 border border-gray-500 bg-yellow-300 rounded-xl font-bold text-xl mt-2 sm:mt-4 hover:bg-yellow-400'>
                        <Link href={"https://www.google.com/search?q=the+haweli+resorts+bihar&rlz=1C1RXQR_enIN1065IN1065&oq=the+haweli+resorts+bihar&gs_lcrp=EgZjaHJvbWUyBggAEEUYOTIICAEQABgWGB7SAQg4MTgyajBqN6gCALACAA&sourceid=chrome&ie=UTF-8&lqi=#lrd=0x398cffda9ed112b7:0xfbd08bbf8248e7d8,3,,,,&rlimm=18145156553316558808"}>
                            Add Reviews
                        </Link></button> */}
                    </div>
            </div>
            {images.map((image, index) => (
                <div
                key={index}
                className={`duration-700 ease-in-out absolute w-full -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2 ${
                    index === activeIndex ? 'opacity-100' : 'opacity-0'
                }`}
                data-carousel-item={index === activeIndex ? 'active' : undefined}
                >
                <img src={image} className="block w-full" alt={`Image ${index + 1}`} />
                </div>
            ))}
            </div>

            <button onClick={handlePrev} type="button" className="absolute top-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer start-0 group focus:outline-none" data-carousel-prev>
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 dark:bg-gray-800/30 group-hover:bg-white/50 dark:group-hover:bg-gray-800/60 group-focus:ring-4 group-focus:ring-white dark:group-focus:ring-gray-800/70 group-focus:outline-none">
                    <svg className="w-4 h-4 text-yellow-200 dark:text-gray-800 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 1 1 5l4 4" />
                    </svg>
                    <span className="sr-only">Previous</span>
                </span>
            </button>
            <button onClick={handleNext} type="button" className="absolute top-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer end-0 group focus:outline-none" data-carousel-next>
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 dark:bg-gray-800/30 group-hover:bg-white/50 dark:group-hover:bg-gray-800/60 group-focus:ring-4 group-focus:ring-white dark:group-focus:ring-gray-800/70 group-focus:outline-none">
                    <svg className="w-4 h-4 text-yellow-200 dark:text-gray-800 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 9 4-4-4-4" />
                    </svg>
                    <span className="sr-only">Next</span>
                </span>
            </button>
        </div>
    );
};

export default RotatingImages;
