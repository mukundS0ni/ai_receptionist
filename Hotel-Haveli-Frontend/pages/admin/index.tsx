// pages/admin.tsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Link from 'next/link';

interface Booking {
  id: number;
  attributes: {
    Name: string;
    Email: string;
    PhoneNo: string;
    BookingInfo: string;
    PayementId: string | null;
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
    StartDate: string | null;
    EndDate: string | null;
  };
}

const AdminPage: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loggedIn, setLoggedIn] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>('');

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await axios.get(`https://haveli-backend.onrender.com/api/bookings`);
        setBookings(response.data.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    if (loggedIn) {
      fetchBookings();
    }
  }, [loggedIn]);

  const handleLogin = () => {

    if (username === 'admin' && password === 'password') {
      setLoggedIn(true);
    } else {
      alert('Invalid credentials');
    }
  };

  const filteredBookings = bookings.filter((booking) =>
    booking.attributes.Name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex items-center justify-center h-full">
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
        <div className="container p-4 mx-auto mt-[80px] h-full">
          <h1 className="mb-4 text-3xl font-bold">Hotel Booking List</h1>
          <div className="flex items-center mb-4">
            <input
              type="text"
              placeholder="Search by Name"
              className="p-2 mr-2 border border-gray-300 rounded-md"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button
              className="px-4 py-2 text-white bg-blue-500 rounded-md"
              onClick={() => setSearchTerm('')}
            >
              Clear
            </button>
            <Link href={"/admin/booking"}>
              <button className="px-4 py-2 ml-3 text-white bg-blue-500 rounded-md">
                Admin Booking
              </button>
            </Link>
          </div>
          <table className="w-full overflow-y-auto bg-white border border-collapse border-gray-300">
            <thead>
              <tr>
                <th className="p-2 border border-gray-300">Name</th>
                <th className="p-2 border border-gray-300">Email</th>
                <th className="p-2 border border-gray-300">PhoneNo</th>
                <th className="p-2 border border-gray-300">Booking Info</th>
                <th className="p-2 border border-gray-300">Payment ID</th>
                <th className="p-2 border border-gray-300">Start Date</th>
                <th className="p-2 border border-gray-300">End Date</th>
                <th className="p-2 border border-gray-300">Created At</th>
              </tr>
            </thead>
            <tbody>
              {filteredBookings.map((booking: Booking) => (
                <tr key={booking.id}>
                  <td className="p-2 border border-gray-300">{booking.attributes.Name}</td>
                  <td className="p-2 border border-gray-300">{booking.attributes.Email}</td>
                  <td className="p-2 border border-gray-300">{booking.attributes.PhoneNo}</td>
                  <td className="p-2 border border-gray-300">{booking.attributes.BookingInfo}</td>
                  <td className="p-2 break-all border border-gray-300">{booking.attributes.PayementId || 'Not available'}</td>
                  <td className="p-2 border border-gray-300">{booking.attributes.StartDate || 'Not specified'}</td>
                  <td className="p-2 border border-gray-300">{booking.attributes.EndDate || 'Not specified'}</td>
                  <td className="p-2 border border-gray-300">
                    {new Date(booking.attributes.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminPage;

export async function getStaticProps() {
  try {
    const response = await axios.get(`https://haveli-backend.onrender.com/api/bookings`);
    const bookings = response.data.data;
    return {
      props: {
        bookings,
      },
    };
  } catch (error) {
    console.error('Error fetching data:', error);
    return {
      props: {
        bookings: [],
      },
    };
  }
}
