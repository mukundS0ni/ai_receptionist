import React, { useEffect, useState } from 'react';
import { checkout } from '../api/checkout';
import Calendar from '@/components/Calendar';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { format, isBefore, startOfMonth, endOfMonth, eachDayOfInterval, startOfDay, subDays, isSameDay } from 'date-fns';


export default function Index() {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [isFormValid, setIsFormValid] = useState(false);
  const [dateDifference, setDateDifference] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const calculateDateDifference = () => {
    if (startDate && endDate) {
      const differenceInTime = endDate.getTime() - startDate.getTime();
      const differenceInDays = Math.ceil(differenceInTime / (1000 * 3600 * 24));
      setDateDifference(differenceInDays);
    } else {
      setDateDifference(null);
    }
  };
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phoneNumber: '',
    startDate: '',
    endDate:'',
    bookingType:'',
  });

  const handleInputChange = (e: any) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleBookRoom = () => {
    formData.startDate = startDate?.toDateString() || "";
    formData.endDate = endDate?.toDateString() || "";
    if( formData.bookingType === "SUIT"){
    checkout({
      lineItems: [{ price: 'price_1ONVnXSBZ9KagvXDUlDZ33cq', quantity: dateDifference !== null ? dateDifference : 1, }],
      data: [formData],
    });}
    if( formData.bookingType === "ROOM"){
      checkout({
        lineItems: [{ price: 'price_1OMmAISBZ9KagvXDW1myi1PB', quantity: dateDifference !== null ? dateDifference : 1, }],
        data: [formData],
      });}
  };

  const checkFormValidity = () => {
    return (
      formData.name.trim() !== '' &&
      formData.email.trim() !== '' &&
      formData.phoneNumber.trim() !== '' &&
      startDate !== null &&
      endDate !== null
    );
  };

  React.useEffect(() => {
    setIsFormValid(checkFormValidity());
    calculateDateDifference();
  }, [formData, startDate, endDate]);

  const [selectedDates, setSelectedDates] = useState<Date[]>([]);
  const [roomAvailable, setRoomAvailable] = useState<number>(1);
  const [roomsimpleAvailable, setRoomAvailable8] = useState<number>(8);
  const [highlightedDates, setHighlightedDates] = useState([]);

  // const handleDateClick = (date: Date) => {
  //   const newSelectedDates = [date];
  //   setSelectedDates(newSelectedDates);
  //   callApi(date);
  // };
  
  useEffect(() => {
    if (selectedDates.length > 0) {
      const selectedDate = selectedDates[0];
      if (selectedDate instanceof Date) {
        const previousDay = new Date(selectedDate);
        previousDay.setDate(selectedDate.getDate()+1);
        callApi(previousDay);}
    }
  }, [selectedDates]);

  const callApi = async (selectedDate: Date) => {
    try {
      setIsLoading(true);
      const formattedDate = selectedDate.toISOString().split('T')[0];
      const response = await fetch(`http://localhost:1337/api/bookingsuits?date=${formattedDate}`);
      const data = await response.json();

      const isSuiteBooked = data.data.some((booking: any) => {
        const bookingDate = new Date(booking.attributes.Date).toISOString().split('T')[0];
        const selectedDateString = selectedDate.toISOString().split('T')[0];
        return bookingDate === selectedDateString;
      });

      // Update room availability based on booking status
      setRoomAvailable(isSuiteBooked ? 0 : 1);

    const secondApiResponse = await fetch(`http://localhost:1337/api/bookingrooms?date=${formattedDate}`);
    const secondApiData = await secondApiResponse.json();

    // Count the number of rooms booked for the specified date
    const numberOfRoomsBooked = secondApiData.data.reduce((count: number, booking: any) => {
      const bookingDate = new Date(booking.attributes.Date).toISOString().split('T')[0];
      const selectedDateString = selectedDate.toISOString().split('T')[0];
      if (bookingDate === selectedDateString) {
        return count + 1;
      }
      return count;
    }, 0);

    // Update room availability based on the second API response
    const updatedRoomAvailability = Math.max(0, 8 - numberOfRoomsBooked);
    setRoomAvailable8(updatedRoomAvailability);
    setIsLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleDateClick = (date: Date) => {
    const newSelectedDates = [date];
    setSelectedDates(newSelectedDates);
  };


  return (
    <div className='flex flex-col items-center justify-center w-full h-full gap-5 sm:flex-row mt-[60px] p-10'>
      <div className='flex-col items-center justify-center w-full h-full'>

      <div className='flex flex-row items-start justify-center w-full h-full'>
        <Calendar selectedDates={selectedDates} highlightedDates={highlightedDates} onDateClick={handleDateClick}/>
      </div>
      <h1 className='mt-2 font-bold text-center'>Suite Availability</h1>
      {isLoading ? (
        // Show loading indicator while fetching
        <p className='text-center'>Loading...</p>
      ) : (
        // Show room availability once data is fetched
        <p className='text-center'>Suites available: {roomAvailable}</p>
      )}
      <h1 className='font-bold text-center'>Simple Room Availability</h1>
      {isLoading ? (
        // Show loading indicator while fetching
        <p className='text-center'>Loading...</p>
      ) : (
        // Show room availability once data is fetched
        <p className='text-center'>Simple Room available: {roomsimpleAvailable}</p>
      )}
      </div>
      <div className='flex flex-row items-center justify-center w-full h-full'>
        <form className='flex flex-col justify-center w-full h-full gap-3 p-10 bg-yellow-200'>
          <p className='m-2 text-3xl font-bold text-center'>Book Your Visit</p>
          {/* Date Range Picker */}
          <div className='flex flex-col items-center justify-center gap-2 sm:flex-row'>
          <svg
          className='w-4 h-4 text-gray-500 dark:text-gray-400'
          aria-hidden='true'
          xmlns='http://www.w3.org/2000/svg'
          fill='currentColor'
          viewBox='0 0 20 20'
        >
          <path d='M20 4a2 2 0 0 0-2-2h-2V1a1 1 0 0 0-2 0v1h-3V1a1 1 0 0 0-2 0v1H6V1a1 1 0 0 0-2 0v1H2a2 2 0 0 0-2 2v2h20V4ZM0 18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8H0v10Zm5-8h10a1 1 0 0 1 0 2H5a1 1 0 0 1 0-2Z' />
        </svg>
            <DatePicker
              selected={startDate}
              onChange={(date) => setStartDate(date)}
              selectsStart
              minDate={new Date()} 
              startDate={startDate}
              endDate={endDate}
              className='border-2 border-gray-200 rounded'
              placeholderText='Select start date'
            />
            <span className='mx-4 text-gray-500'>to</span>
            <svg
          className='w-4 h-4 text-gray-500 dark:text-gray-400'
          aria-hidden='true'
          xmlns='http://www.w3.org/2000/svg'
          fill='currentColor'
          viewBox='0 0 20 20'
        >
          <path d='M20 4a2 2 0 0 0-2-2h-2V1a1 1 0 0 0-2 0v1h-3V1a1 1 0 0 0-2 0v1H6V1a1 1 0 0 0-2 0v1H2a2 2 0 0 0-2 2v2h20V4ZM0 18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8H0v10Zm5-8h10a1 1 0 0 1 0 2H5a1 1 0 0 1 0-2Z' />
        </svg>
            <DatePicker
              selected={endDate}
              onChange={(date) => setEndDate(date)}
              selectsEnd
              startDate={startDate}
              endDate={endDate}
              minDate={startDate}
              className='border-2 border-gray-200 rounded'
              placeholderText='Select end date'
            />
          </div>

          <label htmlFor='bookingType'>Booking Type:</label>
            <select
              id='bookingType'
              name='bookingType'
              value={formData.bookingType}
              onChange={handleInputChange}
              className='border-2 border-gray-200 rounded'
              required
            >
              <option value='' disabled>Select booking type</option>
              <option value='SUIT'>SUIT</option>
              <option value='ROOM'>ROOM</option>
            </select>
          
          <label htmlFor='name'>Name:</label>
          <input
            type='text'
            id='name'
            name='name'
            value={formData.name}
            onChange={handleInputChange}
            placeholder='Name'
            className='border-2 border-gray-200 rounded'
            required
          />

          <label htmlFor='email'>Email:</label>
          <input
            type='email'
            id='email'
            name='email'
            placeholder='Email'
            value={formData.email}
            onChange={handleInputChange}
            className='border-2 border-gray-200 rounded'
            required
          />

          <label htmlFor='phoneNumber'>Phone Number:</label>
          <input
            type='tel'
            id='phoneNumber'
            name='phoneNumber'
            placeholder='Phone Number'
            value={formData.phoneNumber}
            onChange={handleInputChange}
            className='border-2 border-gray-200 rounded'
            required
          />


          <button
            type='button'
            className={`p-2 text-xl font-bold rounded-xl mt-6 
            ${isFormValid ? 'bg-blue-400 hover:bg-blue-500 text-black' : 'text-gray-200 bg-gray-400'}`}
            onClick={handleBookRoom}
            disabled={!isFormValid}
          >
            BOOK NOW
          </button>
        </form>

      </div>
    </div>
  );
}
