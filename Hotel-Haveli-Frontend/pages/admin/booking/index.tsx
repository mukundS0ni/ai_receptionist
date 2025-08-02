// pages/bookings.tsx
import React, { useState } from 'react';
import Calendar from '@/components/Calendar';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { format, isBefore, startOfMonth, endOfMonth, eachDayOfInterval, startOfDay, subDays, isSameDay } from 'date-fns';
import sendPostRequest from '@/pages/api/booking';
import sendForPostRequest from '@/pages/api/bookingsuitddata';
import sendForRoomPostRequest from '@/pages/api/bookingsimpleroom';



const BookingPage: React.FC = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loggedIn, setLoggedIn] = useState(false);
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);
    const [isFormValid, setIsFormValid] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phoneNumber: '',
        startDate: '',
        endDate: '',
        bookingType: '',
    });
    const [dateDifference, setDateDifference] = useState<number | null>(null);
    const checkFormValidity = () => {
        return (
            formData.name.trim() !== '' &&
            formData.email.trim() !== '' &&
            formData.phoneNumber.trim() !== '' &&
            startDate !== null &&
            endDate !== null
        );
    };
    const calculateDateDifference = () => {
        if (startDate && endDate) {
            const differenceInTime = endDate.getTime() - startDate.getTime();
            const differenceInDays = Math.ceil(differenceInTime / (1000 * 3600 * 24));
            setDateDifference(differenceInDays);
        } else {
            setDateDifference(null);
        }
    };
    React.useEffect(() => {
        setIsFormValid(checkFormValidity());
        calculateDateDifference();
    }, [formData, startDate, endDate]);

    const handleInputChange = (e: any) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };


    const handleBookRoom = async () => {
        formData.startDate = startDate?.toDateString() || "";
        formData.endDate = endDate?.toDateString() || "";
        try {
            const { name, email, phoneNumber, startDate, endDate, bookingType } = formData;

            const bookingData = {
                Name: name || '',
                Email: email || '',
                PhoneNo: phoneNumber || '',
                BookingInfo: `Room Booked ${bookingType || ''}`,
                PayementId: 'Admin Dashboard',
                StartDate: startDate || '',
                EndDate: endDate || '',
            };

            const responseData = await sendPostRequest(bookingData);

            const startDateObj = new Date(startDate);
            startDateObj.setDate(startDateObj.getDate() + 1);
            const endDateObj = new Date(endDate);
            for (let currentDate = startDateObj; currentDate <= endDateObj; currentDate.setDate(currentDate.getDate() + 1)) {
                const bookingData2 = {
                    Date: currentDate || "",
                    PersonBooked: name || "",
                };
                try {
                    // Send the booking data to the server
                    if (bookingType === "SUIT") {
                        const responseData = await sendForPostRequest(bookingData2);
                    }

                    if (bookingType === "ROOM") {
                        const responseData = await sendForRoomPostRequest(bookingData2);
                    }

                    console.log(`Booking for ${bookingData.StartDate} has been confirmed`);
                } catch (error) {
                    console.error(`Error booking for ${bookingData.StartDate}:`, error);
                }
            }
            window.alert('Booking has been Confirmed');

        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleLogin = () => {

        if (username === 'admin' && password === 'password') {
          setLoggedIn(true);
        } else {
          alert('Invalid credentials');
        }
      };
    



    return (
        <div className="container mx-auto mt-[72px]">
            <h1 className="mb-4 text-2xl font-bold text-center">Admin Booking Form</h1>
            {!loggedIn ? (
        <div className="max-w-md p-10 m-20 bg-gray-100 rounded-md shadow-md">
          <h2 className="mb-4 text-2xl font-bold">Admin Login</h2>
          <input
            type="text"
            placeholder="Username"
            className="w-full p-2 mb-2 border rounded"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full p-2 mb-4 border rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            className="w-full py-2 text-white bg-blue-500 rounded"
            onClick={handleLogin}
          >
            Login
          </button>
        </div>
      ) : (
            <form className='flex flex-col justify-center w-full h-full gap-3 p-10 mb-5'>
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
            </form>)}
        </div>
    );
};

export default BookingPage;
