import React from 'react'

function AboutHotel() {
  return (
    <div className='flex flex-col items-center justify-center gap-2 mt-20 mb-20'>
        <h1 className='text-4xl font-bold'>RESORT AT A GLANCE</h1>
        <div className='flex flex-row items-center justify-center gap-2'> 
        <hr className="w-48 h-1 mx-auto my-4 bg-gray-900 border-0 rounded md:my-10 dark:bg-gray-700"></hr>
        <img src='/logo.jpg' className='rounded-full w-14 h-14'/>
        <hr className="w-48 h-1 mx-auto my-4 bg-gray-900 border-0 rounded md:my-10 dark:bg-gray-700"></hr>
        </div>
        <h1 className='px-5 sm:text-xl text-center w-auto sm:w-[800px]'>Mr. Swarnjeet Singh spearheads the mission to transform Haweli Resort into a comprehensive destination catering to the diverse needs of travelers and visitors. Renowned for its exceptional amenities, the resort provides an ideal venue for hosting various events.</h1>
    </div>
  )
}

export default AboutHotel