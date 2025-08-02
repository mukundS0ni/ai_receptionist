import React, { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/router';
import sendPostRequest from '@/pages/api/booking';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import sendForPostRequest from '@/pages/api/bookingsuitddata';
import sendForRoomPostRequest from '@/pages/api/bookingsimpleroom';

interface ReceiptData {
  name: string;
  phoneNumber: string;
  email: string;
  sessionId: string;
  startDate: string;
  endDate: string;
  bookingType: string;
}

const ConfirmationPage: React.FC = () => {
  const router = useRouter();
  const [receiptData, setReceiptData] = useState<ReceiptData | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const handlePostRequest = async (postData: ReceiptData) => {
    try {
      const bookingData = {
        Name: postData.name || '',
        Email: postData.email || '',
        PhoneNo: postData.phoneNumber || '',
        BookingInfo: `Room Booked ${postData.bookingType || ''}`,
        PayementId: postData.sessionId || '',
        StartDate: postData.startDate || '',
        EndDate: postData.endDate || '',
      };

      const responseData = await sendPostRequest(bookingData);

      const startDateObj = new Date(postData.startDate);
      startDateObj.setDate(startDateObj.getDate() + 1);
      const endDateObj = new Date(postData.endDate);
      for (let currentDate = startDateObj; currentDate <= endDateObj; currentDate.setDate(currentDate.getDate() + 1)) {
        const bookingData2 = {
          Date: currentDate || "",
          PersonBooked: postData.name || "",
        };
        try {
          // Send the booking data to the server
          if (postData.bookingType === "SUIT") {
            const responseData = await sendForPostRequest(bookingData2);
          }
          
          if (postData.bookingType === "ROOM") {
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

  useEffect(() => {
    const { session_id, name, email, phoneNumber, startDate, endDate, bookingType } = router.query;

    if (
      typeof session_id === 'string' &&
      typeof name === 'string' &&
      typeof email === 'string' &&
      typeof phoneNumber === 'string' &&
      typeof startDate === 'string' &&
      typeof endDate === 'string' &&
      typeof bookingType === 'string'
    ) {
      const receiptData: ReceiptData = {
        name: decodeURIComponent(name),
        email: decodeURIComponent(email),
        phoneNumber: decodeURIComponent(phoneNumber),
        startDate: decodeURIComponent(startDate),
        endDate: decodeURIComponent(endDate),
        bookingType: decodeURIComponent(bookingType),
        sessionId: session_id,
      };

      setReceiptData(receiptData);

      // Call handlePostRequest only when receiptData is not null
      if (receiptData) {
        handlePostRequest(receiptData);
      }
    }
  }, [router.query]);

  const downloadReceipt = () => {
    if (!contentRef.current) {
      return;
    }

    // Use html2canvas to capture the content as an image
    html2canvas(contentRef.current).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF();
      const imgWidth = 210;
      const imgHeight = (canvas.height * imgWidth) / canvas.width * 1.5;
      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);

      // Download the PDF
      pdf.save('receipt.pdf');
    });
  };

  if (!receiptData) {
    return <div className='flex flex-col items-center justify-center w-screen h-screen'>Loading...</div>;
  }

  return (
    <div className='flex flex-col justify-center w-full h-full p-10 my-20' ref={contentRef}>
      <h1 className='text-3xl font-bold text-center'>Recipt for the Booking</h1>
      <h1 className='py-2 text-3xl font-bold text-left'>Booking Details:</h1>
      <p className='py-1 text-lg'>Your Booking ID: {receiptData.sessionId}</p>
      <p className='font-semibold'>Start Date: {receiptData.startDate}</p>
      <p className='font-semibold'>End Date: {receiptData.endDate}</p>
      <p className='font-semibold'>Name: {receiptData.name}</p>
      <p className='font-semibold'>Email: {receiptData.email}</p>
      <p className='font-semibold'>Phone Number: {receiptData.phoneNumber}</p>
      <p className='font-semibold'>Room Booked: {receiptData.bookingType}</p>
      <div className='flex flex-col items-center justify-center'>
        <button onClick={downloadReceipt} className='justify-center w-[300px] p-3 m-2 font-bold bg-green-300 rounded-xl'>Download Receipt</button>
      </div></div>
  );
};

export default ConfirmationPage;
