import React, { useState, useEffect } from 'react';
import { FaChevronLeft } from "react-icons/fa";
import { FaChevronRight } from "react-icons/fa";
import { FaStar } from "react-icons/fa";

function Testimonials() {
  const testimonials = [
    {
      text: 'This is a very great full resort. In this resort, the behavior of their staff and workers is very good...',
      author: 'Holden Caulfield',
      role: 'Local Guide · Level 3',
      image: 'https://lh3.googleusercontent.com/a-/ALV-UjUVw7DV1FhAZhl-T79_vANDGQuSApdMgGuwvYo6lrLn4w=w45-h45-p-rp-mo-br100',
      time: 'a year ago'
    },
    {
      text: 'A great place to stay, along with every possible comfort, the experience is totally budget friendly and they have big places for different events as well, last but not least the only thing I can say is you will get it when you visit..',
      author: 'Akash Vishen',
      role: 'Local Guide · Level 3',
      image: 'https://lh3.googleusercontent.com/a-/ALV-UjWyESgbtyqeqyE9dSdrESNofOV-cg4Aa8p_KLlftFqokw=w75-h75-p-rp-mo-br100',
      time: 'a year ago'
    },
    {
      text: 'It is good for marriage ceremony. All facilities are there.',
      author: 'Pankaj Shrivastava',
      role: '1,628 contributions',
      image: 'https://lh3.googleusercontent.com/a-/ALV-UjUGpmZUtXaqbb0H2_zOB18j7YWOluW5QF6o6Ou8xH2hhnCi=w45-h45-p-rp-mo-br100',
      time: '9 months ago'
    },
        {
      text: 'Nice place to organise any event like marriage or any gathering.',
      author: 'Purushottam Raj',
      role: 'Local Guide · Level 4',
      image: 'https://lh3.googleusercontent.com/a-/ALV-UjUrWKre6opLZRUH4mjB3wQPsNuJ1jb99-qRWEfYCKH7SKN-=w75-h75-p-rp-mo-ba2-br100',
      time: '4 months ago'
    },
        {
      text: 'Best Place for Marriage, Ring Ceremony, Conference, Birthday Party. Affordable Rates',
      author: 'jayant singh',
      role: 'Local Guide · Level 5',
      image: 'https://lh3.googleusercontent.com/a-/ALV-UjUq5zWjLcDiKfolQdBeO_Ap_TcqqRVKf87GQBRMflVsjXM=w75-h75-p-rp-mo-ba3-br100',
      time: '2 years ago'
    },
    {
      text: 'Haveli is the second BEST resort of Aurangabad (Bihar) mostly used for wedding celebrations...',
      author: 'Kumar Saurabh Singh',
      role: 'Local Guide · Level 5',
      image: 'https://lh3.googleusercontent.com/a-/ALV-UjW98gAV9gFFBJ7FAUT-b55gDPSrPFfMLo99gCjQic3LERk=w45-h45-p-rp-mo-ba3-br100',
      time: '9 months ago'
    },
    {
      text: 'Most attractive and adorable',
      author: 'Rohan Patel',
      role: 'Local Guide · Level 6',
      image: 'https://lh3.googleusercontent.com/a-/ALV-UjUUMG6KEOADwu8-44onsGItlhdj6DKUQJT2AbOSvJCz_WA=w75-h75-p-rp-mo-ba4-br100',
      time: '5 months ago'
    },
    {
      text: 'Nice place, spacious',
      author: 'Rohit Raj',
      role: '202 contributions',
      image: 'https://lh3.googleusercontent.com/a/ACg8ocJ0Dz_oe1EVfZ1RF0fPSKzq6ahzG6whcuevQuNeM_yT=w75-h75-p-rp-mo-br100',
      time: 'a year ago'
    },
    // Add more testimonials as needed
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 15000); // Change testimonial every 30 seconds

    return () => clearInterval(interval);
  }, [currentIndex]);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 2 < testimonials.length ? prevIndex + 2 : 0));
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 2 >= 0 ? prevIndex - 2 : testimonials.length - 2));
  };

  return (
    <section className="text-gray-600 body-font">
      <div className="container px-5 pt-5 pb-12 mx-auto">
        <h1 className="mb-12 text-3xl font-medium text-center text-gray-900 title-font">Testimonials</h1>
        <div className="relative flex flex-wrap -m-4">
          {testimonials.slice(currentIndex, currentIndex + 2).map((testimonial, index) => (
            <div
              key={index}
              className={`w-full md:w-1/2 p-4 ${index === 0 ? 'md:pr-2' : 'md:pl-2'}`}
            >
              <div className=" p-8 bg-yellow-400 h-full sm:h-[270px] rounded-xl flex flex-col justify-between" >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  className="block w-5 h-5 mb-4 text-white"
                  viewBox="0 0 975.036 975.036"
                >
                  <path d="M925.036 57.197h-304c-27.6 0-50 22.4-50 50v304c0 27.601 22.4 50 50 50h145.5c-1.9 79.601-20.4 143.3-55.4 191.2-27.6 37.8-69.399 69.1-125.3 93.8-25.7 11.3-36.8 41.7-24.8 67.101l36 76c11.6 24.399 40.3 35.1 65.1 24.399 66.2-28.6 122.101-64.8 167.7-108.8 55.601-53.7 93.7-114.3 114.3-181.9 20.601-67.6 30.9-159.8 30.9-276.8v-239c0-27.599-22.401-50-50-50zM106.036 913.497c65.4-28.5 121-64.699 166.9-108.6 56.1-53.7 94.4-114.1 115-181.2 20.6-67.1 30.899-159.6 30.899-277.5v-239c0-27.6-22.399-50-50-50h-304c-27.6 0-50 22.4-50 50v304c0 27.601 22.4 50 50 50h145.5c-1.9 79.601-20.4 143.3-55.4 191.2-27.6 37.8-69.4 69.1-125.3 93.8-25.7 11.3-36.8 41.7-24.8 67.101l35.9 75.8c11.601 24.399 40.501 35.2 65.301 24.399z"></path>
                </svg>
                <div className='flex flex-row items-center justify-start text-yellow-200'>
                <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar /><span className='ml-2 text-black'>{testimonial.time}</span></div>
                <p className="mb-6 leading-relaxed">{testimonial.text}</p>
                <a className="inline-flex items-center">
                  <img
                    alt="testimonial"
                    src={testimonial.image}
                    className="flex-shrink-0 object-cover object-center w-12 h-12 rounded-full"
                  />
                  <span className="flex flex-col flex-grow pl-4">
                    <span className="font-medium text-gray-900 title-font">{testimonial.author}</span>
                    <span className="text-sm text-gray-500">{testimonial.role}</span>
                  </span>
                </a>
              </div>
            </div>
          ))}

          <button
            className="absolute left-0 transform -translate-y-1/2 top-1/2"
            onClick={handlePrev}
          >
            <FaChevronLeft />
          </button>

          <button
            className="absolute right-0 transform -translate-y-1/2 top-1/2"
            onClick={handleNext}
          >
            <FaChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
