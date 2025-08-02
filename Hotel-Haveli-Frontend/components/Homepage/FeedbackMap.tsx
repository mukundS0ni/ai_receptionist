import React, { useState } from 'react'

function FeedbackMap() {
    const [isLoading, setIsLoading] = useState(false);

    const handleClick = () => {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        window.alert('Thank you!');
      }, 1500);
    };
  return (
    <section className="flex flex-row items-center justify-center w-full">
    <div className="container flex flex-wrap w-full pb-12 sm:flex-nowrap">
      <div className="relative flex items-end justify-start p-4 overflow-hidden border-2 border-gray-200 rounded-lg lg:w-2/3 md:w-1/2 sm:mr-10">
        <iframe
          width="100%"
          height="100%"
          className="absolute inset-0"
          frameBorder="0"
          title="map"
          scrolling="no"
          src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14491.851499918726!2d84.347083!3d24.762462!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398cffda9ed112b7%3A0xfbd08bbf8248e7d8!2sTHE%20HAWELI%20%7C%7C%20RESORT%20%26%20RESTAURANT%20%7C%7C!5e0!3m2!1sen!2sus!4v1702376308043!5m2!1sen!2sus"
          style={{ filter: 'grayscale(0) contrast(1) opacity(0.9)' }}
        ></iframe>
        <div className="relative flex flex-wrap py-6 bg-white rounded shadow-md">
          <div className="px-6 lg:w-1/2">
            <h2 className="text-xs font-semibold tracking-widest text-gray-900 title-font">ADDRESS</h2>
            <p className="mt-1">THE HAWELI RESORT & RESTAURANT, Narbdeshwar Nagar, Rambilash nagar, Bharthauli, Bihar 824101, India</p>
          </div>
          <div className="px-6 mt-4 lg:w-1/2 lg:mt-0">
            <h2 className="text-xs font-semibold tracking-widest text-gray-900 title-font">EMAIL</h2>
            <a href="mailto:example@email.com" className="leading-relaxed text-yellow-500">
            info@haweli.com
            </a>
            <h2 className="mt-4 text-xs font-semibold tracking-widest text-gray-900 title-font">PHONE</h2>
            <p className="leading-relaxed">+91 9718905221</p>
          </div>
        </div>
      </div>
      <div className="flex flex-col w-full mt-8 lg:w-1/3 md:w-1/2 md:ml-auto md:py-8 md:mt-0">
        <h2 className="mb-1 text-lg font-medium text-gray-900 title-font">Feedback Form</h2>
        <p className="mb-5 leading-relaxed text-gray-600">Your feedback is invaluable to us, as it shapes our commitment to continuous improvement and excellence.</p>
        <div className="relative mb-4">
          <label htmlFor="name" className="text-sm leading-7 text-gray-600">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            className="w-full px-3 py-1 text-base leading-8 text-gray-700 transition-colors duration-200 ease-in-out bg-white border border-gray-300 rounded outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200"
          />
        </div>
        <div className="relative mb-4">
          <label htmlFor="email" className="text-sm leading-7 text-gray-600">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            className="w-full px-3 py-1 text-base leading-8 text-gray-700 transition-colors duration-200 ease-in-out bg-white border border-gray-300 rounded outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200"
          />
        </div>
        <div className="relative mb-4">
          <label htmlFor="message" className="text-sm leading-7 text-gray-600">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            className="w-full h-32 px-3 py-1 text-base leading-6 text-gray-700 transition-colors duration-200 ease-in-out bg-white border border-gray-300 rounded outline-none resize-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200"
          ></textarea>
        </div>
        <button 
        onClick={handleClick}
        disabled={isLoading}
        className="px-6 py-2 text-lg text-white bg-yellow-500 border-0 rounded focus:outline-none hover:bg-yellow-600">
            {isLoading ? 'Loading...' : 'Submit'}</button>
        <p className="mt-3 text-xs text-gray-500">
        We genuinely appreciate the time you take to share your thoughts, as it enables us to enhance your experience and better meet your needs. 
        </p>
      </div>
    </div>
  </section>
  )
}

export default FeedbackMap