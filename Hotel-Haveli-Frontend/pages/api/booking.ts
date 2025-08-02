  // api/bookings.ts
const sendPostRequest = async (bookingData: any) => {
    try {
      const response = await fetch(`https://haveli-backend.onrender.com/api/bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          data: bookingData,
        }),
      });
  
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error:', error);
      throw new Error('Failed to send POST request');
    }
  };
  
  export default sendPostRequest;
  