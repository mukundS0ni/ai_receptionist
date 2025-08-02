// pages/accommodation.tsx
import { useEffect, useState } from 'react';
import { FaChevronLeft } from "react-icons/fa";
import { FaChevronRight } from "react-icons/fa";
import Link from 'next/link';

const Accommodation: React.FC = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [currentImageIndex2, setCurrentImageIndex2] = useState(0);

  const roomImages = [
    '/Location/1 (10).jpeg',
    '/Location/1 (14).jpeg',
    // Add more image URLs as needed
  ];
  const roomImages2 = [
    '/Location/1 (10).jpeg',
    '/Location/1 (14).jpeg',
    // Add more image URLs as needed
  ];

  const accommodationData = {
    title: 'Simple Bed Room',
    pricePerNight: '2500',
    features: {
      rooms: 8,
      bathrooms: 1,
      balconies: 1,
      sofas: 1,
    },
    facilities: ['Wifi', 'Television', 'Room Heater'],
    guests: {
      adults: 2,
      children: 1,
    },
    rating: '★★★★★',
  };

  const accommodationData2 = {
    title: 'Suit Room',
    pricePerNight: '3000',
    features: {
      rooms: 1,
      bathrooms: 1,
      balconies: 1,
      sofas: 2,
    },
    facilities: ['Wifi', 'Television', 'Room Heater',"Hall"],
    guests: {
      adults: 3,
      children: 1,
    },
    rating: '★★★★★',
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1 < roomImages.length ? prevIndex + 1 : 0));
  };

  const handlePrevImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex - 1 >= 0 ? prevIndex - 1 : roomImages.length - 1));
  };

  const handleNextImage2 = () => {
    setCurrentImageIndex2((prev) => (prev + 1 < roomImages2.length ? prev + 1 : 0));
  };

  const handlePrevImage2 = () => {
    setCurrentImageIndex2((prev) => (prev - 1 >= 0 ? prev - 1 : roomImages2.length - 1));
  };
  
  useEffect(() => {
    const interval = setInterval(() => {
      handleNextImage();
    }, 5000); // Change testimonial every 30 seconds

    return () => clearInterval(interval);
  }, [currentImageIndex]);

  return (
    <div className='flex flex-col w-full justify-center items-center mt-[75px]'>
       <p className='mx-10 text-2xl font-bold'>ACCOMMODATION</p>
        <p className='text-3xl font-bold '>Our Rooms & Services</p>
        <div className="hidden w-full sm:block">
      <div className='flex flex-row items-center justify-center gap-3 sm:w-full px-80'>
        <hr className="h-1 mx-auto my-4 bg-gray-900 border-0 rounded sm:w-full md:my-10 dark:bg-gray-700"></hr>
        <img src='/logo.jpg' className='w-10 h-10 rounded-full' />
        <hr className="h-1 mx-auto my-4 bg-gray-900 border-0 rounded sm:w-full md:my-10 dark:bg-gray-700"></hr>
      </div>
      </div>
        <p className='mb-5 font-semibold text-center sm:w-[700px]'>Immerse yourself in the epitome of luxury. Book your room now and unlock a world of unparalleled comfort, breathtaking views, and personalized service. Your unforgettable escape begins at our resort.</p>
    <div className="flex flex-col items-center justify-center w-full p-8 sm:flex-row">
      <div className="flex flex-row items-center justify-center w-full" >
      <button
            className="flex"
            onClick={handlePrevImage2}
          >
            <FaChevronLeft className='w-10 h-10'/>
          </button>
        <div className="mb-4 w-full h-[500px]">
          {roomImages.length > 0 && (
            <img
              src={roomImages[currentImageIndex2]}
              alt={`Room ${currentImageIndex2 + 1}`}
              className="object-cover w-full h-[500px] rounded-xl"
            />
          )}
        </div>
        <button
            className="flex"
            onClick={handleNextImage2}
          >
            <FaChevronRight className='w-10 h-10'/>
          </button>
      </div>
      <div className="flex flex-col items-center justify-center w-full p-10 text-center bg-yellow-200 sm:ml-8 sm:w-7/12 rounded-xl">
        <h1 className="text-2xl font-bold">{accommodationData2.title}</h1>
        <p className="text-lg">{`₹${accommodationData2.pricePerNight} per night`}</p>
        <div className="mt-4 text-center">
          <h2 className="text-lg font-semibold">Features</h2>
          <ul className='flex flex-wrap justify-center gap-2 sm:flex-row'>
            {Object.entries(accommodationData2.features).map(([key, value]) => (
              <li className='px-3 py-1 bg-yellow-300 rounded-full' key={key}>{`${value} ${key}`}</li>
            ))}
          </ul>
        </div>
        <div className="mt-4 text-center">
          <h2 className="text-lg font-semibold">Facilities</h2>
          <ul className='flex flex-wrap justify-center gap-2 sm:flex-row'>
            {accommodationData2.facilities.map((facility) => (
              <li className='px-3 py-1 bg-yellow-300 rounded-full' key={facility}>{facility}</li>
            ))}
          </ul>
        </div>
        <div className="mt-4 text-center">
          <h2 className="text-lg font-semibold">Guests</h2>
          <p>{`${accommodationData2.guests.adults} Adults, ${accommodationData2.guests.children} Children`}</p>
        </div>
        <div className="mt-4 text-center">
          <h2 className="text-lg font-semibold">Rating</h2>
          <p className='text-yellow-500'>{accommodationData2.rating}</p>
        </div>
        <Link href={"/booking"}>
        <button className="w-[300px] px-2 py-2 mt-6 font-bold text-xl text-white bg-green-500 hover:bg-green-600 rounded-xl">

          Book Now
        </button></Link>
      </div>
    </div>
    <div className="flex flex-col items-center justify-center w-full p-8 sm:flex-row">
    
      <div className="flex flex-row items-center justify-center w-full" >
      <button
            className="flex"
            onClick={handlePrevImage}
          >
            <FaChevronLeft className='w-10 h-10'/>
          </button>
        <div className="mb-4 w-full h-[500px]">
          {roomImages.length > 0 && (
            <img
              src={roomImages[currentImageIndex]}
              alt={`Room ${currentImageIndex + 1}`}
              className="object-cover w-full h-[500px] rounded-xl"
            />
          )}
        </div>
        <button
            className="flex"
            onClick={handleNextImage}
          >
            <FaChevronRight  className='w-10 h-10'/>
          </button>
      </div>

      <div className="flex flex-col items-center justify-center w-full p-10 text-center bg-yellow-200 sm:ml-8 sm:w-7/12 rounded-xl">
        <h1 className="text-2xl font-bold">{accommodationData.title}</h1>
        <p className="text-lg">{`₹${accommodationData.pricePerNight} per night`}</p>
        <div className="mt-4 text-center">
          <h2 className="text-lg font-semibold">Features</h2>
          <ul className='flex flex-wrap justify-center gap-2 sm:flex-row'>
            {Object.entries(accommodationData.features).map(([key, value]) => (
              <li className='px-3 py-1 bg-yellow-300 rounded-full' key={key}>{`${value} ${key}`}</li>
            ))}
          </ul>
        </div>
        <div className="mt-4 text-center">
          <h2 className="text-lg font-semibold">Facilities</h2>
          <ul className='flex flex-wrap justify-center gap-2 sm:flex-row'>
            {accommodationData.facilities.map((facility) => (
              <li className='px-3 py-1 bg-yellow-300 rounded-full' key={facility}>{facility}</li>
            ))}
          </ul>
        </div>
        <div className="mt-4 text-center">
          <h2 className="text-lg font-semibold">Guests</h2>
          <p>{`${accommodationData.guests.adults} Adults, ${accommodationData.guests.children} Children`}</p>
        </div>
        <div className="mt-4 text-center">
          <h2 className="text-lg font-semibold">Rating</h2>
          <p className='text-yellow-500'>{accommodationData.rating}</p>
        </div>
        <Link href={"/booking"}>
        <button className="w-[300px] px-2 py-2 mt-6 font-bold text-xl text-white bg-green-500 hover:bg-green-600 rounded-xl">

          Book Now
        </button></Link>
      </div>
    </div>
    </div>
  );
};

export default Accommodation;
