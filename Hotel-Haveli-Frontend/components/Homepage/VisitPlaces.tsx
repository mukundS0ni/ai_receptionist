import React, { useEffect, useState } from 'react';
import PlaceCard from '../PlaceCard';
import { FaChevronLeft } from "react-icons/fa";
import { FaChevronRight } from "react-icons/fa";
import Link from 'next/link';

const places = [
  { name: 'Mahabodhi Temple', image: '/bola.jpg',href: 'https://www.google.com/maps/place/Mahabodhi+Temple/@24.6959222,84.9888444,17z/data=!3m1!4b1!4m6!3m5!1s0x39f32c5b4bd80877:0xf8dd2e286fa80c97!8m2!3d24.6959222!4d84.9914193!16zL20vMDFneXl2?hl=en&entry=ttu' },
  { name: 'Maa Tara Chandi Mandir', image: '/Taramaa.jpg',href: 'https://www.google.com/maps/place/Tara+Chandi+Temple/@24.9213813,84.0450052,17z/data=!3m1!4b1!4m6!3m5!1s0x398db11b5b311209:0x7e8f136d5233703a!8m2!3d24.9213813!4d84.0475801!16s%2Fg%2F11c1s15cxl?hl=en&entry=ttu'},
  { name: 'Maa Mundesh- wari Mandir', image: '/maamun.jpg',href: 'https://www.google.com/maps/place/Maa+Mundeshwari+Temple/@24.983559,83.5623373,17z/data=!3m1!4b1!4m6!3m5!1s0x398e77bc22d30b09:0xf2c389e81820b357!8m2!3d24.983559!4d83.5649122!16s%2Fm%2F0gvr5yg?hl=en&entry=ttu'},
  { name: 'Maa Tutla Bhawani Mandir', image: '/maatutla.jpg',href: 'https://www.google.com/maps/place/Maa+Tutleswari+Bhawani+Dham/@24.7958902,83.9233696,13z/data=!4m10!1m2!2m1!1sMaa+Tutla+Bhawani+Mandir!3m6!1s0x398db4b7f64047ed:0x251445fb19804664!8m2!3d24.7958785!4d83.9995925!15sChhNYWEgVHV0bGEgQmhhd2FuaSBNYW5kaXJaGiIYbWFhIHR1dGxhIGJoYXdhbmkgbWFuZGlykgEMaGluZHVfdGVtcGxlmgEjQ2haRFNVaE5NRzluUzBWSlEwRm5TVVJOZDAxRWIwSlJFQUXgAQA!16s%2Fg%2F11c2nzwyj1?hl=en&entry=ttu'},
  { name: 'Bodh Gaya', image: '/bodhgaya.jpg',href: 'https://www.google.com/maps/place/Bodh+Gaya,+Bihar,+India/@24.6991562,84.9645964,14z/data=!3m1!4b1!4m6!3m5!1s0x39f32c5fbc12ed3d:0x9bbc5dccc57d96e!8m2!3d24.6961343!4d84.9869547!16zL20vMDFneXkw?hl=en&entry=ttu'},
  { name: 'Rajgir', image: '/rajgi.jpg',href: 'https://www.google.com/maps/place/Rajgir,+Bihar,+India/@25.0112059,85.3828703,13z/data=!3m1!4b1!4m6!3m5!1s0x39f2eff4cd5ebae5:0xb1784d0c433cd2b7!8m2!3d25.0261746!4d85.4173739!16zL20vMDN0aHlx?hl=en&entry=ttu'},
  { name: 'Dev Temple', image: '/devtemp.jpg',href: 'https://www.google.com/maps/place/Dev+mandir/@24.6852455,84.3020486,14z/data=!4m10!1m2!2m1!1sDev+Temple!3m6!1s0x398cf985ebf77ecd:0x1e2d2e1480a5b1a1!8m2!3d24.6852455!4d84.3401574!15sCgpEZXYgVGVtcGxlkgEMaGluZHVfdGVtcGxl4AEA!16s%2Fg%2F11sx0dlbf_?hl=en&entry=ttu'},
  { name: 'Maa Satya Chandi Mandir', image: '/satya.jpg',href: 'https://www.google.com/maps/place/Satyachandi+Temple/@24.7534176,84.3177107,17z/data=!3m1!4b1!4m6!3m5!1s0x398cfe571c279bcb:0x1a7145466041cd38!8m2!3d24.7534176!4d84.3202856!16s%2Fg%2F11c2pdz2f7?hl=en&entry=ttu'},
];

const VisitPlaces = () => {
  const [startIndex, setStartIndex] = useState(0);
  const [isMobileView, setIsMobileView] = useState(typeof window !== 'undefined' && window.innerWidth <= 600);

  const handlePrevClick = () => {
    setStartIndex((prev) => (prev + 2 < places.length ? prev + 2 : 0));
  };

  const handleNextClick = () => {
    setStartIndex((prev) => (prev - 2 >= 0 ? prev - 2 : places.length - 2));
  };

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
    <div className='flex flex-col items-center justify-center w-full h-full gap-4 mt-2'>
      <p className='text-xl font-bold sm:text-4xl'>Popular Nearby Locations</p>
      <div className="hidden w-full mb-4 sm:block">
      <div className='flex flex-row items-center justify-center gap-3 sm:w-full px-80'>
        <hr className="h-1 mx-auto my-4 bg-gray-900 border-0 rounded sm:w-full md:my-10 dark:bg-gray-700"></hr>
        <img src='/logo.jpg' className='w-10 h-10 rounded-full' />
        <hr className="h-1 mx-auto my-4 bg-gray-900 border-0 rounded sm:w-full md:my-10 dark:bg-gray-700"></hr>
      </div>
      </div>
      <div className='flex flex-row w-full px-10 pb-10'>
        <button onClick={handlePrevClick}>
          <FaChevronLeft />
        </button>
        <div className={`flex ${isMobileView ? 'flex-row' : 'flex-row'} w-full gap-3`}>
          {places.slice(startIndex, startIndex + (isMobileView ? 2 : 4)).map((place, index) => (
            <a href={place.href} key={index}>
            <PlaceCard  name={place.name} image={place.image} /></a>
          ))}
        </div>
        <button onClick={handleNextClick}>
          <FaChevronRight />
        </button>
      </div>
    </div>
  );
};

export default VisitPlaces;
