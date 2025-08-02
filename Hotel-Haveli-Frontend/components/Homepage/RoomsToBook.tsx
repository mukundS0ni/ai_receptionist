import Link from 'next/link'
import React from 'react'

export default function RoomsToBook() {
  return (
    <div className='flex flex-col items-center justify-center p-10 bg-yellow-100'>

        <p className='mx-10 text-xl font-bold'>ACCOMMODATION</p>
        <p className='text-xl font-bold sm:text-3xl '>Our Rooms & Services</p>
        <div className="hidden w-full mb-4 sm:block">
      <div className='flex flex-row items-center justify-center gap-3 sm:w-full px-80'>
        <hr className="h-1 mx-auto my-4 bg-gray-900 border-0 rounded sm:w-full md:my-10 dark:bg-gray-700"></hr>
        <img src='/logo.jpg' className='w-10 h-10 rounded-full' />
        <hr className="h-1 mx-auto my-4 bg-gray-900 border-0 rounded sm:w-full md:my-10 dark:bg-gray-700"></hr>
      </div>
      </div>
        <p className='mb-5 font-semibold text-center sm:w-[700px]'>Immerse yourself in the epitome of luxury. Book your room now and unlock a world of unparalleled comfort, breathtaking views, and personalized service. Your unforgettable escape begins at our resort.</p>
    <div className="flex flex-col w-full gap-4 p-2 sm:flex-row sm:h-[400px]">
    <div className="relative justify-center w-full rounded-xl hover:scale-95">
        <Link href={"/accommodation"} className='w-full'>
      <img src='/Location/1 (10).jpeg' alt='ds' className='object-cover w-full h-full rounded-xl' />
      <h3 className=' absolute bottom-0 w-full rounded-b-xl text-[10px] font-bold text-center text-gray-900 bg-yellow-500 sm:p-2 sm:text-[18px]'>ROOMS</h3>
      </Link>
    </div>

    <div className="relative justify-center w-full rounded-xl hover:scale-95">
    <Link href={"/contact"} className='w-full'>
      <img src='/hall12.jpg' alt='ds' className='object-cover w-full h-full rounded-xl' />
      <h3 className=' absolute bottom-0 w-full rounded-b-xl text-[10px] font-bold text-center text-gray-900 bg-yellow-500 sm:p-2 sm:text-[18px]'>BANQUET</h3>
        </Link>
    </div>    

    <div className="relative justify-center w-full rounded-xl hover:scale-95">
    <Link href={"/contact"} className='w-full'>
      <img src='/pool.jpg' alt='ds' className='object-cover w-full h-full rounded-xl' />
      <h3 className=' absolute bottom-0 w-full rounded-b-xl text-[10px] font-bold text-center text-gray-900 bg-yellow-500 sm:p-2 sm:text-[18px]'>PARTY</h3>
    </Link>
    </div>
    </div>
    </div>
  )
}
