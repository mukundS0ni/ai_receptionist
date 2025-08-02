// pages/RestaurantPage.tsx
import Head from 'next/head';
import { FC, useState } from 'react';
import { FaPhoneVolume } from "react-icons/fa6";
import { FaWhatsapp } from "react-icons/fa";
import { FaChevronLeft } from "react-icons/fa";
import { FaChevronRight } from "react-icons/fa";

// src/restaurantData.ts
const restaurantImages = [
    'pool.jpg',
    '/1.jpg',
  ];
  
const contactInfo = {
    address: '123 Restaurant Street, Cityville',
    phone: '123-456-7890',
    email: 'info@example.com',
  };
  

const RestaurantPage: FC = () => {
    const [currentImageIndex2, setCurrentImageIndex2] = useState(0);
    const handleNextImage2 = () => {
        setCurrentImageIndex2((prev) => (prev + 1 < restaurantImages.length ? prev + 1 : 0));
      };
    
      const handlePrevImage2 = () => {
        setCurrentImageIndex2((prev) => (prev - 1 >= 0 ? prev - 1 : restaurantImages.length - 1));
      };
  return (
    <div className='flex flex-col w-full justify-center items-center mt-[75px]'>
    <p className='mx-10 text-xl font-bold'>RESTAURANT</p>
     <p className='text-3xl font-bold '>Order Food & Services</p>
     <div className="hidden w-full sm:block">
      <div className='flex flex-row items-center justify-center gap-3 sm:w-full px-80'>
        <hr className="h-1 mx-auto my-4 bg-gray-900 border-0 rounded sm:w-full md:my-10 dark:bg-gray-700"></hr>
        <img src='/logo.jpg' className='w-10 h-10 rounded-full' />
        <hr className="h-1 mx-auto my-4 bg-gray-900 border-0 rounded sm:w-full md:my-10 dark:bg-gray-700"></hr>
      </div>
      </div>
      <p className='mb-5 font-semibold text-center'>
      Book your food now and experience the exquisite flavors that await you at our resort.
      </p>
    <div className="flex flex-col w-full p-4 mx-auto sm:flex-row">
    <div className="flex flex-row items-center justify-center w-full" >
      <button
            className="flex"
            onClick={handlePrevImage2}
          >
            <FaChevronLeft className='w-10 h-10'/>
          </button>
        <div className="mb-4 w-full h-[500px]">
          {restaurantImages.length > 0 && (
            <img
              src={restaurantImages[currentImageIndex2]}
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

      <div className="container p-4 mx-auto sm:w-9/12">
      <h1 className="mb-6 text-3xl font-semibold text-center">Contact Us</h1>

      <div className="mb-6">
        <h2 className="mb-2 text-xl font-semibold">Address</h2>
        <p className='text-lg'>
          Plot No - 303 , Narbdeshwar Nagar , Bharthauli Road , Jasoiya More
          <br />
          Aurangabad (Bihar)- 824101
        </p>
      </div>

      <div className="mb-6">
        <h2 className="mb-2 text-xl font-semibold">Call Us</h2>
        <span className='flex flex-row items-center text-xl'><FaPhoneVolume />+91-9718905221</span>
        <span className='flex flex-row items-center text-xl'><FaPhoneVolume />+91-8789618100</span>
      </div>

      <div className="mb-6">
        <h2 className="mb-2 text-xl font-semibold">Whatsapp</h2>
        <span className='flex flex-row items-center text-xl'><FaWhatsapp className='w-6 h-6'/>+91-9718905221</span>
      </div>

      <div className="mb-6">
        <h2 className="mb-2 text-xl font-semibold">Email</h2>
        <p className='text-xl'>info@haweli.com</p>
      </div>
    </div>
    </div>
    </div>
  );
};

export default RestaurantPage;
