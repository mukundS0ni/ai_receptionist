// pages/test.tsx
import React, { useState } from 'react';
import sendPostRequest from './api/booking';

const TestPage: React.FC = () => {
  const [response, setResponse] = useState<any>(null);

  const handlePostRequest = async () => {
    try {
      const bookingData = {
        Name: 'John Doe',
        Email: 'john.doe@example.com',
        PhoneNo: '123-456-7890',
        BookingInfo: 'Booking details for John Doe',
        PaymentId: 'ABC123',
        StartDate: "Now",
        EndDate: "End"
      };

      const data = await sendPostRequest(bookingData);
      setResponse(data);
      window.alert("Booking has been Confirmed")
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <div className="container flex items-center justify-center w-screen h-screen mx-auto mt-10 text-center fle-col">
      <h1 className="mb-5 text-3xl font-bold">Testing Page</h1>

      <button
        className="px-4 py-2 font-bold text-white bg-blue-500 rounded hover:bg-blue-700"
        onClick={handlePostRequest}
      >
        Send POST Request
      </button>

      {response && (
        <div className="mt-5">
          <h2 className="mb-2 text-xl font-bold">Response:</h2>
          <pre className="p-3 bg-gray-200">{JSON.stringify(response, null, 2)}</pre>
        </div>
      )}
    </div>
  );
};

export default TestPage;
